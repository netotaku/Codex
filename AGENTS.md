# Easy Listening

Easy Listening is a permanent home for independent creative and technical experiments. Preserve the cookbook's visual language. Keep each experiment free to develop its own identity and minimise dependencies and browser JavaScript.

## Workflow

Fetch upstream with `git fetch --all`, then inspect `git status -sb` and divergence before editing. Preserve local work. Use a focused branch based on current main and review the diff before integration. The easylistening branch contains the historical podcast application. Keep it separate. Never merge, push or deploy without authorisation.

## Architecture

- Astro owns static routes in `src/pages`, shared document structure in `src/layouts`, and build-time data discovery. Keep output deployable from `dist` without a server.
- Use `src/components` for shared Astro markup and Vue interactions. Hydrate only where reactive state benefits the interface. Small behaviours like theme switching can use native scripts.
- Keep experiment data, calculations, components and styles under `src/experiments/<slug>`. Prefer independently testable functions. Place original static assets and licences in `public/<slug>`.
- The cookbook uses a single Vue island. Preserve hash URLs, filter context, defaults, substitution and scaling rules, checklists, attribution, screen wake behaviour, printing and exports. Keep receipt output 384px wide and narrow print content 48mm wide. Keep the shared kitchen hero at 1200:573 with theme-specific chef overlays.
- The policy page uses a legacy filename. Run the full npm build so the path compatibility step runs.

## Registering an experiment

Create `src/experiments/<slug>/experiment.json` following the cookbook example. Include title, description, category, route, status and created (ISO calendar date). Optionally provide thumbnail as an image URL. For an internal route add an Astro page at `src/pages/<slug>/index.astro`, wrap it in BaseLayout and import only that experiment's styles. For an external experiment use an absolute HTTPS route. The homepage discovers metadata at build time and sorts newest first. Verify the generated link and metadata.

## Design system

- Import shared SCSS via `src/styles/main.scss`. Keep settings, base, layout, components, themes and utilities separate. Use @use and @forward. Sass variables and mixins serve compile-time concerns. CSS custom properties own runtime tokens.
- Use one partial per BEM block. Keep block__element, block--modifier, responsive rules and states together. Use low specificity, native attributes and semantic HTML. Avoid inline styles, styling IDs, deep nesting, framework-scoped shared styles and duplicated CSS.
- Keep locally hosted Roboto with system sans fallbacks at 137.5%, 8/16/24px spacing, horizontal keylines, 44px pill controls, Solarized light and dark palettes, Solarized orange #cb4b16 with white active text, and theme-specific links. Retain Lucide attribution. Use the existing component markup and styles.
- BaseLayout resolves the easy-theme cookie before paint and migrates the legacy cookbook preference. Default to system appearance. Keep the policy accurate when changing storage or third-party requests.
- Demonstrate every new shared pattern on /patterns/ using production components or their native BEM markup. Show applicable default, selected, disabled, hover and keyboard focus behaviour. Verify keyboard operation, visible focus, labels, accessible names, contrast, reduced motion and both themes. Preserve print access to both recipe panels.

## Validation and deployment

Use npm ci, npm run dev, npm test, npm run build and npm run preview. After a build, npm run test:browser starts a temporary preview and uses locally installed Chrome. It mocks Wikimedia and Wake Lock. Check real devices where available. The recipe regression digest represents the original calculated outputs at commit 2a52035. Review individual recipe changes before updating that baseline.

Compare screen and print at 390, 768 and 1200px, including index, questions, ingredients and method. Check narrow print, PNG dimensions and clipboard text separately. Netlify runs npm run build and publishes dist. The footer uses COMMIT_REF or local Git HEAD and displays the first seven characters linked to the full revision. Without Git metadata it shows Local.
