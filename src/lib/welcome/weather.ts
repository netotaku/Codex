import { clock } from "./calendar";
import { selection } from "../../data/greetings.json";

export type Observation = {
  observed: number;
  temperatureC: number | null;
  windKph: number | null;
  weather: string;
  sunriseISO: string | null;
  sunsetISO: string | null;
};
const empty = (status: string) => ({
  status,
  temperatureC: null,
  windKph: null,
  weather: null,
  isDaylight: null,
  sunriseISO: null,
  sunsetISO: null,
  minutesFromSunrise: null,
  minutesFromSunset: null,
});
export function conditions(ob: Observation | null, now: Date) {
  if (!ob) return empty("unavailable");
  if (!Number.isFinite(ob.observed)) return empty("invalid");
  const age = (+now - ob.observed) / 60000;
  if (!Number.isFinite(age) || age < 0) return empty("invalid");
  if (age > selection.weatherMaxAgeMinutes) return empty("stale");
  const today = (iso: string | null) =>
    iso &&
    Number.isFinite(Date.parse(iso)) &&
    clock(new Date(iso)).date === clock(now).date
      ? iso
      : null;
  const sunriseISO = today(ob.sunriseISO),
    sunsetISO = today(ob.sunsetISO);
  const difference = (iso: string | null) =>
    iso ? (+now - Date.parse(iso)) / 60000 : null;
  const rise = difference(sunriseISO),
    set = difference(sunsetISO);
  return {
    status: "fresh",
    temperatureC: ob.temperatureC,
    windKph: ob.windKph,
    weather: ob.weather,
    sunriseISO,
    sunsetISO,
    minutesFromSunrise: rise,
    minutesFromSunset: set,
    isDaylight: rise === null || set === null ? null : rise >= 0 && set < 0,
  };
}
