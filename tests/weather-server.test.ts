import { afterEach, expect, test, vi } from "vitest";
import { fixtures } from "../src/data/weather-fixtures.json";
import { refresh, read } from "../src/lib/welcome/server";

const db = vi.hoisted(() => ({
  get: vi.fn(),
  getWithMetadata: vi.fn(),
  setJSON: vi.fn(),
}));
vi.mock("@netlify/blobs", () => ({ getStore: () => db }));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.useRealTimers();
  vi.resetAllMocks();
});
test("off by default, scheduled reservation, cached reads, failed transport and lock contention", async () => {
  const fixture = fixtures[0];
  vi.useFakeTimers();
  vi.setSystemTime(new Date(fixture.nowISO));
  const transport = vi
    .fn()
    .mockResolvedValueOnce(Response.json(fixture.transport.body))
    .mockRejectedValueOnce(Error());
  vi.stubGlobal("fetch", transport);
  for (const [key, value] of Object.entries({
    NETLIFY_LOCAL: "",
    DEPLOY_ID: "test",
    WEATHER_PLAN_VERIFIED: "true",
    WEATHER_MODE: "off",
    XWEATHER_CLIENT_ID: "example",
    XWEATHER_CLIENT_SECRET: "example",
    WEATHER_DAILY_BUDGET: "24",
    WEATHER_REFRESH_MINUTES: "60",
  }))
    vi.stubEnv(key, value);
  await refresh();
  expect(db.getWithMetadata).not.toHaveBeenCalled();
  vi.stubEnv("WEATHER_MODE", "live");
  db.getWithMetadata.mockResolvedValue(null);
  db.setJSON.mockResolvedValueOnce({ modified: false });
  await refresh();
  expect(transport).not.toHaveBeenCalled();
  db.setJSON.mockResolvedValue({ modified: true, etag: "test" });
  await refresh();
  const saved = structuredClone(db.setJSON.mock.calls.at(-1)![1]);
  expect(saved.observation.temperatureC).toBe(18);
  db.get.mockResolvedValue(saved);
  expect(await (await read()).json()).toEqual(saved.observation);
  db.getWithMetadata.mockResolvedValue({ data: saved, etag: "test" });
  await refresh();
  expect(transport).toHaveBeenCalledTimes(1);
  vi.advanceTimersByTime(3600000);
  await refresh();
  expect(transport).toHaveBeenCalledTimes(2);
  expect(db.setJSON.mock.calls.at(-1)![1].observation).toBeUndefined();
  vi.advanceTimersByTime(3600001);
  expect((await read()).status).toBe(204);
});
