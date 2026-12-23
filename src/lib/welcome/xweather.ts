import { adapter } from "../../data/weather-fixtures.json";
import type { Observation } from "./weather";
const record = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object";
const finite = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) ? v : null;
function solar(iso: unknown, seconds: unknown) {
  if (typeof iso === "string" && Number.isFinite(Date.parse(iso))) return iso;
  const date = new Date((finite(seconds) ?? NaN) * 1000);
  return Number.isFinite(+date) ? date.toISOString() : null;
}
function condition(ob: Record<string, unknown>) {
  const primary =
    "weatherPrimaryCoded" in ob
      ? ob.weatherPrimaryCoded
      : ob.weatherCodedPrimary;
  const fallback =
    !primary &&
    !ob.weatherCoded &&
    (!ob.weather ||
      /^(partly cloudy|sunny|clear|mostly sunny|mostly cloudy|cloudy|overcast|fair)$/i.test(
        String(ob.weather),
      )) &&
    typeof ob.cloudsCoded === "string" &&
    /^(CL|FW|SC|BK|OV)$/.test(ob.cloudsCoded)
      ? ob.cloudsCoded
      : "";
  const parts = String(primary || fallback).split(":");
  const code = parts.at(-1)!,
    heavy = adapter.heavyRainOverride;
  if (heavy.codes.includes(code) && heavy.intensities.includes(parts[1]))
    return heavy.value;
  const map: Record<string, string> = adapter.weatherCodeMap;
  return Object.hasOwn(map, code) ? map[code] : "unknown";
}
export function xweather(body: unknown): Observation | null {
  if (!record(body) || body.success !== true) return null;
  const row = Array.isArray(body.response) ? body.response[0] : body.response;
  if (!record(row) || !record(row.ob)) return null;
  const ob = row.ob,
    wind = finite(ob.windSpeedKPH);
  return {
    observed:
      ob.QCcode === 0
        ? NaN
        : (finite(ob.timestamp ?? row.obTimestamp) ?? NaN) * 1000,
    temperatureC: finite(ob.tempC),
    windKph: wind !== null && wind >= 0 ? wind : null,
    weather: condition(ob),
    sunriseISO: solar(ob.sunriseISO, ob.sunrise),
    sunsetISO: solar(ob.sunsetISO, ob.sunset),
  };
}
