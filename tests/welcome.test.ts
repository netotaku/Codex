import { test, expect, vi } from "vitest";
import { calendar, clock } from "../src/lib/welcome/calendar";
import {
  anniversaries,
  officialBanks,
  refreshBanks,
} from "../src/lib/welcome/data";
import { conditions } from "../src/lib/welcome/weather";
import { xweather } from "../src/lib/welcome/xweather";
import { select } from "../src/lib/welcome/select";
import { account, reserve } from "../src/lib/welcome/quota";
import { fixtures } from "../src/data/weather-fixtures.json";
import {
  bankHolidays,
  resolvedOccasionExamples,
} from "../src/data/special-occasions.json";

const data = { anniversaries, banks: bankHolidays.events, observation: null };
const pick = (date: string) => select(new Date(date + "T12:00Z"), data);
test("London periods and midnight", () => {
  for (const [time, period] of Object.entries({
    "04:59": "night",
    "05:00": "morning",
    "11:59": "morning",
    "12:00": "afternoon",
    "16:59": "afternoon",
    "17:00": "evening",
    "22:59": "evening",
    "23:00": "night",
  })) {
    expect(clock(new Date("2026-12-31T" + time + "Z")).key).toBe(
      "2026-12-31/" + period,
    );
  }
  expect(clock(new Date("2027-01-01T00:00Z")).key).toBe("2027-01-01/night");
  expect(clock(new Date("2027-03-28T04:00Z")).period).toBe("morning");
  expect(clock(new Date("2027-10-31T04:00Z")).period).toBe("night");
  expect(clock(new Date("2027-07-01T23:00Z")).date).toBe("2027-07-02");
});
test("movable and fixed occasion examples, opt-ins and overlap", () => {
  for (const examples of Object.values(resolvedOccasionExamples))
    for (const { date, id } of examples) {
      expect(
        calendar(date, [], [id]).special.map((s) => s.id),
        date,
      ).toContain(id);
    }
  expect(calendar("2026-03-15").holidayIds.has("mothering-sunday")).toBe(false);
  expect(calendar("2028-02-29").holidayIds.has("leap-day")).toBe(true);
  expect(calendar("2027-12-03").seasonalIds).toEqual([
    "deep-winter",
    "winter-approaching",
    "festive-build-up",
  ]);
});
test("priorities and territory-specific anniversary copy", () => {
  for (const [date, id] of Object.entries({
    "2027-12-25": "christmas-day",
    "2027-12-27": "substitute",
    "2027-01-01": "new-year",
    "2027-03-28": "easter",
    "2027-05-03": "early-may-bank-holiday",
    "2027-11-27": "hendrix-birth",
    "2027-02-04": "rumours",
    "2027-03-03": "3-feet-high-and-rising",
    "2027-07-31": "timeless",
  }))
    expect(pick(date).group).toBe(id);
  expect(pick("1976-02-04").group).not.toBe("rumours");
  expect(pick("2027-03-03").text).not.toMatch(/anniversary|released|came out/i);
  expect(calendar("2031-05-05").bank).toBeUndefined();
});
test("official titles, substitutes and offline fallback", async () => {
  const banks = officialBanks([
    { title: "New Year's Day", date: "2030-01-02", notes: "Substitute day" },
    { title: "Extra holiday", date: "2030-06-01" },
  ]);
  expect(banks[0]).toMatchObject({ id: "new-years-day", substitute: true });
  expect(banks[1].id).toBe("other");
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(Error()));
  try {
    expect(await refreshBanks("node_modules/.cache/nonexistent-test")).toEqual(
      data.banks,
    );
  } finally {
    vi.unstubAllGlobals();
  }
});
test.each(fixtures)("$id", ({ nowISO, transport, expected }) => {
  expect(conditions(xweather(transport.body), new Date(nowISO))).toEqual(
    expected,
  );
});
test("inclusive boundaries, stability, stale and severe conditions", () => {
  const now = new Date(fixtures[0].nowISO);
  const base = xweather(fixtures[0].transport.body)!;
  const choose = (patch: Partial<typeof base>) =>
    select(now, { ...data, observation: { ...base, ...patch } });
  for (const [temperatureC, group] of [
    [2, "cold"],
    [2.1, "spring"],
    [16.9, "spring"],
    [17, "spring-warmth"],
    [27, "hot"],
  ] as const)
    expect(choose({ temperatureC }).group).toBe(group);
  expect(choose({ weather: "thunder", temperatureC: 30 }).weather).toBe(false);
  expect(choose({ observed: +now - 7200001 }).weather).toBe(false);
  expect(choose({ observed: +now - 7200000 }).weather).toBe(true);
  expect(choose({ temperatureC: null, windKph: 40 }).group).toBe("wind");
  expect(choose({})).toEqual(choose({}));
  expect(
    select(
      now,
      { ...data, observation: { ...base, temperatureC: 28 } },
      choose({}),
    ),
  ).toEqual(choose({}));
  expect(select(now, data, choose({})).weather).toBe(false);
});
test("rolling budget, cost, auth pause and resets", () => {
  const state = reserve(null, 0, 60, 3, "v1")!;
  expect(reserve(state, 100, 60, 3, "v1")).toBeNull();
  account(
    state,
    new Response(null, { headers: { "X-Cost-Tokens": "2" } }),
    0,
    "v1",
  );
  expect(reserve(state, 3600000, 60, 3, "v1")).toBeNull();
  expect(reserve(state, 86400000, 60, 3, "v1")).toBeTruthy();
  account(
    state,
    new Response(null, {
      status: 429,
      headers: {
        "Retry-After": "7200",
        "X-RateLimit-Reset-Period": new Date(10800000).toUTCString(),
      },
    }),
    0,
    "v1",
  );
  expect(state.until).toBe(10800000);
  account(state, new Response(null, { status: 401 }), 0, "v1");
  expect(reserve(state, 86400000, 60, 3, "v1")).toBeNull();
  expect(reserve(state, 86400000, 60, 3, "v2")).toBeTruthy();
});
test("summer and solar boundaries, provider aliases and freezing rain", () => {
  const now = new Date("2027-07-14T12:00:00Z");
  const raw = (
    fixtures[0].transport.body as { response: { ob: Record<string, unknown> } }
  ).response;
  const { weatherPrimaryCoded, ...rest } = raw.ob;
  const parse = (changes: Record<string, unknown>) =>
    xweather({ success: true, response: { ob: { ...rest, ...changes } } })!;
  expect(parse({ weatherCodedPrimary: ":VH:R" }).weather).toBe("heavy-rain");
  expect(parse({ weatherPrimaryCoded: "::ZR" }).weather).toBe("unknown");
  const choose = (temperatureC: number, minutes = 240) =>
    select(now, {
      ...data,
      observation: {
        ...parse({ weatherPrimaryCoded: "::SC" }),
        observed: +now,
        temperatureC,
        sunriseISO: new Date(+now - minutes * 60000).toISOString(),
        sunsetISO: "2027-07-14T21:00:00Z",
      },
    }).group;
  expect(choose(22)).toBe("warm");
  expect(choose(26)).toBe("warm");
  expect(choose(26.1)).toBe("summer");
  expect(choose(15, -15)).toBe("sunrise");
  expect(choose(15, 35)).toBe("sunrise");
  expect(choose(15, 36)).toBe("summer");
});
