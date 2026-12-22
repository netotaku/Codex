# Easy Listening

A static Astro and Vue site for independent experiments.

- `/` lists experiments from local metadata.
- `/patterns/` demonstrates the shared SCSS design system.
- `/cookbook/` contains the adaptive cookbook. Recipe times and profiles are approximate. The data includes reconstructed recipes.
- `/cookbook/cookies.html` explains preferences and Wikimedia requests.

Use Node 24 LTS and npm. Run `npm ci` and `npm run dev` to start locally. Run `npm test`, `npm run build` and `npm run test:browser` to verify the site with Google Chrome installed. Use `npm run preview` to review the production output.

Netlify builds with `npm run build` and publishes `dist/`. Local builds require no Netlify environment variables. Inline icons are based on Lucide (ISC). The 384px thermal receipt has not been tested on printer hardware.

See [AGENTS.md](AGENTS.md) for experiment registration, design conventions and testing.
