# Easy Listening

A static Astro and Vue site for independent experiments.

- `/` lists experiments from local metadata.
- Würd (`/quote/`) ports [netotaku/quote](https://github.com/netotaku/quote) (eaf4aac). The static build requests a batch from ZenQuotes and uses local puzzles if unavailable. No player requests or Netlify function are needed for quotes.
- `/cookbook/` contains the adaptive cookbook. Recipe times and profiles are approximate. The data includes reconstructed recipes.
- `/privacy/` explains site preferences, analytics and Wikimedia requests.

Use Node 24 LTS and npm. Run `npm ci` and `npm run dev` to start locally. Run `npm test`, `npm run build` and `npm run test:browser` to verify the site with Google Chrome installed. Use `npm run preview` to review the production output.

Netlify builds with `npm run build` and publishes `dist/`. Local builds require no Netlify environment variables. Inline icons are based on Lucide (ISC). The 384px thermal receipt has not been tested on printer hardware.

See [AGENTS.md](AGENTS.md) for experiment registration, design conventions and testing.

## Homepage greeting

Run `npm run dev` for the London clock and synthetic overcast conditions.
`WEATHER_FIXTURE=spring-sunshine npm run dev` selects a case from
`src/data/weather-fixtures.json` and freezes the clock at its recorded instant.
Set `WELCOME_NOW` to an ISO timestamp with offset to override the development clock.
Use a fresh tab when comparing fixtures in the same period. Ordinary static
builds never include fixture observations. They refresh England and Wales dates
from GOV.UK with a local build cache and a checked-in fallback.

### Optional production weather

Leave weather off until the Xweather account owner has confirmed the observations
entitlement, token limits, storage terms and attribution, and verified the
Netlify Functions and Blobs allowance. No external weather service is needed
for the site to work.

- In the Netlify production context only, set `WEATHER_MODE=live` and
  `WEATHER_PLAN_VERIFIED=true` for Builds and Functions. Set the two Xweather
  credentials from `.env.example` as Functions-only secrets. Redeploy to apply.
- The hourly scheduled function reserves the shared budget before fetching.
  Set `WEATHER_REFRESH_MINUTES` in whole hours expressed in minutes and
  `WEATHER_DAILY_BUDGET` in cost tokens per rolling 24 hours. Defaults are
  60 minutes and 24 tokens. Lower the budget as required. Set
  `WEATHER_LOCATION` to override Bristol. The public function only reads
  normalised observations. Data older than two hours is ignored.
- After an authentication failure, correct the credentials and change
  `WEATHER_AUTH_REVISION` to a new non-secret value to resume refreshes.
  To disable both functions, switch the mode off and redeploy.
