import { getStore } from "@netlify/blobs";
import { provider, cache } from "../../data/weather-fixtures.json";
import { reserve, account, type State } from "./quota";
import { conditions } from "./weather";
import { xweather } from "./xweather";

const key = "observations";
const store = () =>
  getStore({ name: "welcome-weather", consistency: "strong" });
const location = () => process.env.WEATHER_LOCATION || provider.defaultLocation;
function enabled() {
  return (
    process.env.WEATHER_MODE === "live" &&
    process.env.WEATHER_PLAN_VERIFIED === "true" &&
    !process.env.NETLIFY_LOCAL &&
    !!process.env.DEPLOY_ID
  );
}
// Only generated for an opted-in Netlify production build. This public
// handler can only read the last scheduled observation.
export async function read() {
  if (enabled()) {
    const state: State | null = await store().get(key, { type: "json" });
    if (
      state?.location === location() &&
      state.observation &&
      conditions(state.observation, new Date()).status === "fresh"
    )
      return Response.json(state.observation, {
        headers: { "Cache-Control": "no-store" },
      });
  }
  return new Response(null, { status: 204 });
}
export async function refresh() {
  const {
    XWEATHER_CLIENT_ID: id,
    XWEATHER_CLIENT_SECRET: secret,
    WEATHER_AUTH_REVISION: revision = "",
  } = process.env;
  if (!enabled() || !id || !secret) return;
  const db = store();
  const old = await db.getWithMetadata(key, { type: "json" });
  const state = reserve(
    old?.data ?? null,
    Date.now(),
    Number(
      process.env.WEATHER_REFRESH_MINUTES ?? cache.suggestedRefreshMinutes,
    ),
    Number(
      process.env.WEATHER_DAILY_BUDGET ??
        cache.suggestedMaxRequestsPerRolling24Hours,
    ),
    revision,
  );
  if (!state) return;
  // Reserve before network I/O, even if the scheduler retries or we time out.
  const lock = await db.setJSON(
    key,
    state,
    old ? { onlyIfMatch: old.etag } : { onlyIfNew: true },
  );
  if (!lock.modified || !lock.etag) return;
  const url = new URL(
    provider.endpoint.replace("{location}", encodeURIComponent(location())),
    provider.baseUrl,
  );
  url.search = new URLSearchParams({
    client_id: id,
    client_secret: secret,
  }).toString();
  delete state.observation;
  try {
    const response = await fetch(url, {
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    account(state, response, Date.now(), revision);
    if (response.ok) {
      const body = await response.json();
      if (
        /invalid_client|invalid_secret|unauthori|access_denied/i.test(
          body?.error?.code,
        )
      )
        state.blocked = revision;
      const observation = xweather(body);
      if (
        observation &&
        conditions(observation, new Date()).status === "fresh"
      ) {
        state.observation = observation;
        state.location = location();
      }
    }
  } catch {
    // Never log request URLs or provider errors containing credentials.
  }
  await db.setJSON(key, state, { onlyIfMatch: lock.etag });
}
