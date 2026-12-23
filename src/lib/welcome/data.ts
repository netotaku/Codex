import { mkdir, readFile, writeFile } from "node:fs/promises";
import { albums } from "../../data/music-releases.json";
import { events } from "../../data/cultural-calendar.json";
import { bankHolidays, region } from "../../data/special-occasions.json";
import type { Bank } from "./calendar";

// Project only greeting data into the page. Disputed releases already have
// non-anniversary wording in their authored messages.
export const anniversaries = [
  ...events,
  ...albums.map((a) => ({
    ...a,
    year: Number(a.releaseDate.slice(0, 4)),
    monthDay: a.releaseDate.slice(5),
  })),
].map(({ id, monthDay, year, priority, weight, messages }) => ({
  id,
  monthDay,
  year,
  priority,
  weight,
  messages,
}));

const canonical = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z]/g, "")
    .replace(/substituteday$/, "");
export function officialBanks(
  rows: { date: string; title: string; notes?: string }[],
): Bank[] {
  if (!Array.isArray(rows) || !rows.length) throw Error("Missing holidays");
  const fresh = rows.map(({ title, date, notes }) => {
    if (!title || new Date(date).toISOString().slice(0, 10) !== date)
      throw Error("Invalid holiday");
    const id =
      bankHolidays.events.find((b) => canonical(b.title) === canonical(title))
        ?.id ?? "other";
    return { id, date, substitute: /substitute/i.test(title + " " + notes) };
  });
  const covered = new Set(fresh.map((b) => b.date.slice(0, 4)));
  return [
    ...fresh,
    ...bankHolidays.events.filter((b) => !covered.has(b.date.slice(0, 4))),
  ];
}
// A warm build can reuse the last successful official response offline.
export async function refreshBanks(
  cacheDir = "node_modules/.cache/easy-listening",
) {
  const file = cacheDir + "/holidays.json";
  try {
    const response = await fetch(bankHolidays.apiUrl, {
      signal: AbortSignal.timeout(4000),
    });
    if (response.ok) {
      const rows = (await response.json())[region].events;
      const banks = officialBanks(rows);
      try {
        await mkdir(cacheDir, { recursive: true });
        await writeFile(file, JSON.stringify(rows));
      } catch {
        /* Read-only builds still use the fresh data. */
      }
      return banks;
    }
  } catch {
    /* Fall through to local data. */
  }
  try {
    return officialBanks(JSON.parse(await readFile(file, "utf8")));
  } catch {
    return bankHolidays.events;
  }
}
