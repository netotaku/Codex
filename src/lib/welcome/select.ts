import { groups, selection } from "../../data/greetings.json";
import { bankHolidays } from "../../data/special-occasions.json";
import { calendar, clock, type Bank } from "./calendar";
import { conditions, type Observation } from "./weather";
import type { anniversaries } from "./data";

type Group = Pick<
  (typeof groups)[number],
  "id" | "weight" | "priority" | "messages"
>;
type When = (typeof groups)[number]["when"];
export type Context = {
  banks: Bank[];
  anniversaries: typeof anniversaries;
  observation: Observation | null;
};
export type Picked = { key: string; id: string; weather: boolean };
const bounded = (value: number | null, min?: number, max?: number) =>
  (min === undefined && max === undefined) ||
  (value !== null && value >= (min ?? -Infinity) && value <= (max ?? Infinity));
export function matchesWeather(w: When, c: ReturnType<typeof conditions>) {
  return (
    c.status === "fresh" &&
    !!c.weather &&
    selection.weatherVocabulary.includes(c.weather) &&
    !["unknown", "thunder"].includes(c.weather) &&
    (!w.weatherAny || w.weatherAny.includes(c.weather)) &&
    (w.isDaylight === undefined || w.isDaylight === c.isDaylight) &&
    bounded(c.temperatureC, w.minTemperatureC, w.maxTemperatureC) &&
    bounded(c.windKph, w.minWindKph) &&
    bounded(
      c.minutesFromSunrise,
      w.minutesFromSunrise?.min,
      w.minutesFromSunrise?.max,
    ) &&
    bounded(
      c.minutesFromSunset,
      w.minutesFromSunset?.min,
      w.minutesFromSunset?.max,
    )
  );
}
function usesWeather(w: When) {
  return !!(
    w.weatherAny ||
    w.minutesFromSunrise ||
    w.minutesFromSunset ||
    w.isDaylight !== undefined ||
    w.minTemperatureC !== undefined ||
    w.maxTemperatureC !== undefined ||
    w.minWindKph !== undefined
  );
}
// Independent stable draws for group and message.
function draw(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return (h >>> 0) / 2 ** 32;
}
export function select(now: Date, data: Context, previous?: Picked) {
  const { date, key, period } = clock(now);
  const { bank, special, monthDay, year, weekday, seasonalIds, holidayIds } =
    calendar(date, data.banks);
  const weather = conditions(data.observation, now);
  const eligible: Group[] = groups.filter(
    ({ when: w }) =>
      !w.isBankHoliday &&
      (!w.periods || w.periods.includes(period)) &&
      (!w.weekdays || w.weekdays.includes(weekday)) &&
      (!w.monthDays || w.monthDays.includes(monthDay)) &&
      (!w.holidayIds || w.holidayIds.some((id) => holidayIds.has(id))) &&
      (!w.seasonalIds ||
        w.seasonalIds.some((id) => seasonalIds.includes(id))) &&
      (!usesWeather(w) || matchesWeather(w, weather)),
  );
  for (const event of special) if (!event.greetingGroupId) eligible.push(event);
  if (bank && !special.some((s) => s.id === bank.id)) {
    const list = bankHolidays.greetingGroups;
    const bankGroup =
      list.find((g) => g.id === (bank.substitute ? "substitute" : bank.id)) ??
      list.find((g) => g.id === "other")!;
    eligible.push({ ...bankGroup, weight: 1 });
  }
  eligible.push(
    ...data.anniversaries.filter(
      (a) => a.monthDay === monthDay && (!a.year || year >= a.year),
    ),
  );
  const isWeather = (g: Group) =>
    groups.some((group) => group.id === g.id && usesWeather(group.when));
  const result = (group: Group, message: Group["messages"][number]) => ({
    key,
    ...message,
    weather: isWeather(group),
    group: group.id,
  });
  if (previous?.key === key) {
    // Hold the chosen copy for this period, unless weather becomes unsafe or stale.
    const pool =
      previous.weather &&
      weather.status === "fresh" &&
      weather.weather &&
      !["unknown", "thunder"].includes(weather.weather)
        ? groups
        : eligible;
    for (const group of pool) {
      const message = group.messages.find((m) => m.id === previous.id);
      if (message) return result(group, message);
    }
  }
  const priority = Math.max(...eligible.map((g) => g.priority));
  const tier = eligible.filter((g) => g.priority === priority);
  let target =
    draw(key + "/group") * tier.reduce((sum, g) => sum + g.weight, 0);
  const group = tier.find((g) => (target -= g.weight) < 0)!;
  const messages = group.messages.filter(
    (m) => group.messages.length === 1 || m.id !== previous?.id,
  );
  return result(
    group,
    messages[Math.floor(draw(key + "/message") * messages.length)],
  );
}
