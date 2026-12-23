# Easy Listening

A static Astro and Vue site for independent experiments.

- `/` lists experiments from local metadata.
- Würd (`/quote/`) ports [netotaku/quote](https://github.com/netotaku/quote) (eaf4aac). The static build requests a batch from ZenQuotes and uses local puzzles if unavailable. No player requests or Netlify function are needed for quotes.
- `/cookbook/` contains the adaptive cookbook. Recipe times and profiles are approximate. The data includes reconstructed recipes.
- `/privacy/` explains site preferences, analytics and Wikimedia requests.

Use Node 24 LTS and npm. Run `npm ci` and `npm run dev` to start locally. Run `npm test`, `npm run build` and `npm run test:browser` to verify the site with Google Chrome installed. Use `npm run preview` to review the production output.

Netlify builds with `npm run build` and publishes `dist/`. Local builds require no Netlify environment variables. Inline icons are based on Lucide (ISC). The 384px thermal receipt has not been tested on printer hardware.

See [AGENTS.md](AGENTS.md) for experiment registration, design conventions and testing.
