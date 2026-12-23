import { selection } from "../../data/greetings.json";
import { windows } from "../../data/seasonal-calendar.json";
import { occasions, bankHolidays } from "../../data/special-occasions.json";

const london = new Intl.DateTimeFormat("en-GB", {
  timeZone: selection.timezone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
export function clock(now: Date) {
  const { year, month, day, hour, minute } = Object.fromEntries(
    london.formatToParts(now).map((p) => [p.type, p.value]),
  );
  const date = [year, month, day].join("-"),
    time = hour + ":" + minute;
  const period = Object.entries(selection.periods).find(
    ([, { start, endExclusive: end }]) =>
      start < end ? time >= start && time < end : time >= start || time < end,
  )![0];
  return { date, period, key: date + "/" + period };
}

// Gregorian Easter, Meeus/Jones/Butcher. UTC here represents calendar days.
function easter(year: number) {
  const div = Math.floor,
    a = year % 19,
    b = div(year / 100),
    c = year % 100;
  const h =
    (19 * a + b - div(b / 4) - div((b - div((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * div(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * div((a + 11 * h + 22 * l) / 451) + 114;
  return Date.UTC(year, div(n / 31) - 1, (n % 31) + 1);
}
export type Bank = Pick<
  (typeof bankHolidays.events)[number],
  "date" | "id" | "substitute"
>;
export function calendar(
  date: string,
  banks: Bank[] = bankHolidays.events,
  optIn: string[] = [],
) {
  const day = new Date(date),
    year = day.getUTCFullYear(),
    monthDay = date.slice(5),
    weekday = day.getUTCDay() || 7;
  const seasonalIds = windows
    .filter(({ start, end }) =>
      start > end
        ? monthDay >= start || monthDay <= end
        : monthDay >= start && monthDay <= end,
    )
    .map((w) => w.id);
  const special = occasions.filter(({ id, enabledByDefault, rule: r }) => {
    if (!enabledByDefault && !optIn.includes(id)) return false;
    switch (r.type) {
      case "fixed":
        return monthDay === r.monthDay;
      case "easterOffset":
        return +day === easter(year) + r.days! * 86400000;
      case "nthWeekday":
        return (
          day.getUTCMonth() + 1 === r.month &&
          weekday === r.weekday &&
          (r.n === -1
            ? new Date(+day + 7 * 86400000).getUTCMonth() !== day.getUTCMonth()
            : Math.ceil(day.getUTCDate() / 7) === r.n)
        );
      default:
        return false;
    }
  });
  const bank = banks.find((b) => b.date === date);
  const holidayIds = new Set(special.map((s) => s.id));
  if (bank) holidayIds.add(bank.id);
  return { monthDay, year, weekday, seasonalIds, special, bank, holidayIds };
}
