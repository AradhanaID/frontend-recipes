# Frontend Recipes

A React UI library with **zero runtime dependencies**, and the documentation site that explains it.

The premise: a component library should be small enough that you could rebuild it yourself. There is no package to install — you copy a component's `.tsx` and its styles into your project and import them by path. Everything a library normally delegates — class merging, controlled state, focus trapping, scroll locking, label/ARIA wiring — is in those files, short enough to read in one sitting.

Each component page on the docs site opens with its exact source, read from `packages/ui/src` at build time, so there is no gap between what a page shows and what the library contains.

Every component exists in three styling flavors — **Tailwind** (the default), **CSS Modules**, and **StyleX** — and a picker in the site header sets which one the copy blocks print. The prop API, the ARIA, and the behavior are identical across all three; only the expression of the styles changes, and a test enforces the parity.

## Layout

```
frontend-recipes/
├─ apps/docs/                @frontend-recipes/docs — Next.js 16 + MDX docs site
└─ packages/ui/              @frontend-recipes/ui  — the library
   └─ src/
      ├─ components/         canonical tree (tsx + css + test)
      ├─ flavors/
      │  ├─ css-modules/     plain CSS Modules, the library's own expression
      │  ├─ tailwind/        utility classes over a @theme mapping
      │  └─ stylex/          stylex.create over typed token variables
      ├─ internal/           cx, useControllableState, Field, focus, slug
      ├─ styles/             tokens.css, base.css, index.css
      └─ index.ts            public API
```

## Getting started

Requires Node 22+ and pnpm 10+.

```bash
pnpm install
pnpm dev
```

The docs site runs at `http://localhost:3000`. The library is consumed through `transpilePackages`, so there is no build step during development — editing a component updates the site immediately.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Docs site in development mode |
| `pnpm build` | Builds the library to `dist/`, then the docs site |
| `pnpm test` | Component tests, including flavor parity and a real Tailwind compile |
| `pnpm typecheck` | Type-checks every workspace package |
| `pnpm lint` | ESLint, flat config, including React 19 rules |

## Components

Twelve: Badge, Button, Card, Checkbox, Dialog, Input, Radio, Select, Switch, Table, Tabs, Textarea.

Each one is built on the platform where the platform is correct. `Checkbox`, `Radio`, and `Switch` are real `<input>` elements with `appearance: none`; `Select` is a real `<select>`; `RadioGroup` is a `<fieldset>`. Only `Tabs` (roving tabindex) and `Dialog` (portal, focus trap, scroll lock) need real JavaScript, and both are written to be read.

## Design language

Boxy, ruled, and deliberately restrained.

- Every corner is square. One token, `--fr-radius: 0`, used by every component and never overridden.
- Edges are 1px rules. There is exactly one shadow in the system and it has no blur (`3px 3px 0`).
- Paper, ink, and one accent (Emerald) reserved for interaction, plus a bright emerald held back for ornament.
- No font ships with the library. `--fr-font-sans` defaults to the platform UI face, so a component you copy renders correctly before you make any typographic decision. The docs site sets its own face locally, and no component depends on it.

## Notes

- The library is consumed by copying files, not by installing a package. Each component page prints its exact source at build time, read from `packages/ui/src`, in the styling flavor the reader selects.
- `packages/ui/src/flavors/flavors.test.tsx` renders every component in all three flavors and compares them. It is what keeps the trees from drifting; adding a component without adding it there is an incomplete change.
- `packages/ui/src/flavors/tailwind-compile.test.ts` runs Tailwind in-process and asserts every class the flavor uses compiles. A utility class string is invisible to TypeScript, and this is the only thing that catches a typo in one.
- `tailwindcss` and `@stylexjs/stylex` are dev dependencies of the library, not runtime ones. Nothing in the canonical tree imports them.
- MDX pages must not use `import type` — the MDX compiler's acorn pass cannot parse type-only imports. Use a plain `export const metadata = { ... }`.
- Code blocks are highlighted at build time with Shiki, using a theme written against the library's `--fr-*` tokens (`apps/docs/lib/code-theme.ts`). That is deliberate: a stock theme would introduce a palette the design system does not have, and a token-based one follows dark mode without a second theme. The highlighter never reaches the browser.
- No type assertions (`as const`, `as unknown`, `x as Type`) anywhere in the source. `packages/ui/src/no-assertions.test.ts` enforces it. Import aliases (`import { Badge as BadgeCss }`) are the one permitted `as`, because they rename a binding rather than assert a type — the flavor parity test needs them to import three same-named exports.
