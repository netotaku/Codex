import { select, type Context, type Picked } from "./select";
import { clock } from "./calendar";
import { selection } from "../../data/greetings.json";
import { type Observation } from "./weather";

export function start() {
  const heading = document.querySelector<HTMLElement>("[data-welcome]")!;
  const config: Context & {
    live: boolean;
    frozen?: string;
    fixtureNow?: string;
  } = JSON.parse(document.querySelector("#welcome-data")!.textContent!);
  const storage = "easy-welcome";
  let previous: Picked | undefined;
  try {
    previous = JSON.parse(sessionStorage.getItem(storage) || "null");
  } catch {}
  let checked = "",
    expires = Infinity;
  async function update() {
    const now =
      config.frozen && Number.isFinite(Date.parse(config.frozen))
        ? new Date(config.frozen)
        : new Date();
    const { key } = clock(now);
    if (checked === key && +now <= expires) return;
    checked = key;
    let observation = config.observation;
    if (config.live) {
      try {
        const response = await fetch("/.netlify/functions/weather", {
          signal: AbortSignal.timeout(1800),
        });
        if (response.status === 200)
          observation = (await response.json()) as Observation;
      } catch {}
      if (key !== checked) return;
    } else if (observation && config.fixtureNow && !config.frozen) {
      // Rebase the default development fixture without freezing the real clock.
      const shift = +now - Date.parse(config.fixtureNow);
      const move = (iso: string | null) =>
        iso ? new Date(Date.parse(iso) + shift).toISOString() : null;
      observation = {
        ...observation,
        observed: observation.observed + shift,
        sunriseISO: move(observation.sunriseISO),
        sunsetISO: move(observation.sunsetISO),
      };
    }
    const { text, id, weather } = select(
      now,
      { ...config, observation },
      previous,
    );
    heading.textContent = text;
    previous = { key, id, weather };
    try {
      sessionStorage.setItem(storage, JSON.stringify(previous));
    } catch {}
    expires =
      config.live && weather && observation
        ? observation.observed + selection.weatherMaxAgeMinutes * 60000
        : Infinity;
    const credit = document.querySelector<HTMLElement>("[data-weather-credit]");
    if (credit) credit.hidden = !weather;
  }
  update();
  if (!config.frozen) {
    setInterval(update, 30000);
    window.addEventListener("pageshow", update);
    document.addEventListener("visibilitychange", update);
  }
}
