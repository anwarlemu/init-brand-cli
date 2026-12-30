# init-ds (working on the harness itself)

This repo is the CLI, the component library and the brand assets that apply the Init brand to anything: web apps
in any stack (React and Next.js first, then Vue, Svelte, Astro, Angular, plain HTML and server templates), web pages,
social posts, ads, decks and merch. The library comes in two flavors that must render identically: React (the source
of truth) and web components (Lit), ported from React. `README.md` says how it is used. Apps that install it get a
different contract, written from `brand/contract.md`.

## Loop

```sh
bun install          # root and apps/www
bun run build        # tsc (src -> dist), then scripts/build-brand.mjs (brand -> build: css, theme, tokens.json,
                     # fonts, logos, icons, and build/generators: the ribbon and threads bundled for node)
bun run registry     # scripts/build-registry.ts: validate, write apps/www/public/r, value check, tsc for both flavors
bun run ci           # build, limits, registry, tests; must pass before you commit
bun run parity       # every example as React and as web components, compared in a browser (port 3351)
bun run docs:build   # the docs site's production build, as Vercel runs it: after every registry change
```

The docs site: `bun run --cwd apps/www build`, then `bun run --cwd apps/www start` (port 3700; 3000 is the owner's).
It needs `build/` and the registry outputs first (`bun run ci`). `DOCS_URL=http://localhost:3700 bun run test:docs`
sweeps it.

## Where things are

- `brand/`: the only brand-specific content. `tokens.css` is the single source of values (`--ds-*`: light at `:root`, dark
  under `[data-theme="dark"]`, the product's look (compact sizes, round corners, frosted glass) under
  `[data-surface="product"]`, an app window on the website under `[data-surface="window"]`, sections that stay light or blue
  under `[data-ground]`, the 1080 canvas as `--ds-asset-*`); `base.css` the base layer; `fade.css` the scroll fade
  (`fade-y`, `fade-x`, `fade-xy`): every scroll box that can cut content off takes it; `brand.json` names, fonts, icons,
  groups and the logo rules; `principles.md` and `principles.json` (product and website rules, voice), `illustration.md`,
  `agent-guide.md`, `contract.md`, `elements.json` (apply's roles and per-kind recipes); `fonts/` (the site's files, static
  cuts for the renderers, licenses); `logo/source/` and `logo/svg/` (written by `scripts/make-logos.mjs`, never redrawn);
  `assets/` (templates, recipes, layouts and the palette the asset engine reads); `briefs/` (example ad briefs).
- `registry/`: the library. `react/components/<group>/<Name>.tsx` (groups in brand.json: ui, product, site, visuals),
  `react/hooks/`, `react/lib/` (cn, transition), `react/examples/<item>/<Example>.tsx`; `lib/*.ts` framework-free code
  both flavors import (`ribbon.ts` and `pulse.ts`: the ribbon and its light; `threads.ts` and `thread-art.ts`: the thread
  drawings; `logos.ts`: the logo's paths; `pages/*.ts`: the page templates' copy); `elements/components/<group>/<name>.ts` (+ `<name>.css`), `elements/lib/` (the shared chunk),
  `elements/examples/<item>/<Example>.html`; `docs/<item>.md` (frontmatter: name, title, type, group, description,
  use_for, never, source, files, examples as `Name | Label | center half`). Library files import each other as
  `@/react/...` and `@/lib/...` (React) or `@/elements/...` and `@/lib/...` (elements).
- `scripts/build-registry.ts` validates every item, derives files, requires and packages from imports, writes one JSON
  per item plus `index.json` into `apps/www/public/r`, shadcn-style registries at `/r/react/` and `/r/elements/`,
  `apps/www/lib/registry.generated.json` and `examples.generated.tsx`, runs the value check over everything and
  type-checks both flavors. `scripts/registry-flavors.ts` and `scripts/build-elements.mjs` build the element modules
  (prebuilt into `apps/www/public/elements/`).
- `apps/www/`: the docs site (Next.js 16). `@` points at `registry/`, so pages and `/preview/<item>/<example>` render
  the real React files. One rail (filter, Introduction, All components, Theme, groups A to Z), component pages
  (install, previews, usage, props, React and element examples, source, previous and next), the theme page (every
  token, the logo set, the ribbon, the drawings and what moves).
- `apps/parity/`: React and element examples in the same frame; `scripts/check-parity.mjs` compares them (pixels under
  0.5% at 1440 and 390, shared components also on the product surface, computed styles of every `data-ds` element, the keyboard trail and the steps in
  `apps/parity/interactions/<item>.mjs`). `PORTING.md` is the recipe.
- `src/`: the CLI (`bin.js` -> `dist/cli.js`). `check/` (the value check), `convert/` (apply's restyle, in every file
  type including Vue SFCs), `project/graph.ts`, `commands/` (apply, add, init, library: view, search, info, diff; list,
  tokens; image, deck, video, merch, brand, principles, component, manifest; illustrate: ribbon, sky, drawing, stamp, stamps), `assets/` (the
  asset engine: scenes drawn to SVG and rasterized by resvg, templates, merch, PNG and PDF writers; layouts live in
  `brand/assets/*.json`, written by `scripts/assets/gen-*.mjs`), `image/` (fonts and text measuring),
  `brand/`, `component/` (list, inspect, emit React), `library/` (registry and project detection), `lib/brand.ts`.
- `test/`: vitest for the check, the build outputs, the registry, the generators and the CLI on temporary apps.

## Source of truth

- The website: github.com/anwarlemu/init-website (a clone at `~/Desktop/TRIAGE/Work/Agencidev/init-website`, read only).
  It is plain HTML and CSS: `index.html` and `assets/site/`. Its `.env.local` and its preview password never come into this repository.
- The product: init-intelligence/platform-design-sandbox, branch `init-branding`, read only.
- `brand/site-coverage.md` maps every part to its source. Measure computed styles at 1440 and 390 in both themes. Never
  ship customers' logos, quotes, names or certification links: examples use Acme.

## Rules

- No brand strings in `src/` (read `brand/brand.json`); `scripts/ci-limits.mjs` enforces it, and no em dashes in
  prose. American spelling, sentence case.
- Library items use only brand tokens (theme utilities or `var(--ds-*)`), follow the animation rules (Emil Kowalski's:
  no ease-in, no transition-all, durations from the `--ds-duration-*` steps, hover behind `(hover: hover)`, reduced
  motion handled, icons never move on hover), take data through props and slots (no Next imports, API calls or auth),
  and have a docs entry, a React example and its element twin. Every component root carries `data-ds="<file-name>"`.
- The ribbon and the drawings are generated (`registry/lib/ribbon.ts`, `threads.ts`, `thread-art.ts`), never pasted as images.
- `cn` joins classes and does not merge them: a component's own width wins over one passed in, so size a wrapper instead.
- The surface sets corners, glass and shadow through tokens: a component uses `notch-*`, `plate-*` or `rounded-container`
  and never asks which surface it is on. Check every change on both (`?surface=product` in `apps/parity`).
- `plate-*` draws behind an element and needs `relative`; `notch-*` clips it, so menus and focus rings need a plate.
- Apps install the `release` branch, a compiled tree (`scripts/make-release.mjs`); `bun run release` runs CI,
  `registry:release` (every item in React and web components) and parity, builds it and force-pushes it.

## Do not

- Kill processes by pattern; stop only PIDs you started. Port 3000 is the owner's.
- Modify init-website, platform-design-sandbox, conare-web, brand-dev-webapp, context-dashboard, console-agencidev or the other brand CLI repos. Commit
  `build`, `dist`, `node_modules` or generated registry output.
