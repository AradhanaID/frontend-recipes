# @frontend-recipes/ui

A React UI library with no runtime dependencies — and no install step. Each component is a `.tsx` file plus the styles it imports, copied into your project and imported by path.

```tsx
import { Button } from "./ui/components/Button/Button";
```

React 19 is the only requirement. There is no manifest entry, no build step, and no import specifier to resolve.

## Copying a component

Every component exists in three styling flavors, and the documentation site prints whichever one you pick:

- **CSS Modules** — the default. `Button.tsx` plus `button.module.css`.
- **Tailwind** — `Button.tsx` alone, with utility classes resolving to theme names from a shared `theme.css`.
- **StyleX** — `Button.tsx` alone, with styles declared through `stylex.create` and values read from `tokens.stylex.ts`.

The source trees live under `src/flavors/`. Each is self-contained; the canonical tree in `src/components/` is what the docs site renders.

```
src/flavors/css-modules/
  styles/
    tokens.css        ← colours, sizes, durations; copy once
    base.css          ← the page reset; copy once
  internal/
    cx.ts             ← class-name join, 8 lines
    Field.tsx         ← label, hint, error, ARIA
  components/
    Button/
      Button.tsx
      button.module.css
```

Copy the component's folder plus anything it imports from `internal/`, keeping the relative paths intact. The documentation site prints the exact file set, read from this source at build time, as the first section of each component page.

## What is in the box

Twelve components: Badge, Button, Card, Checkbox, Dialog, Input, Radio, Select, Switch, Table, Tabs, Textarea.

Plus the primitives they are built from, so you can build your own recipes on the same foundations:

- `Field` — label, hint, error, and the ARIA wiring between them.
- `useControllableState` — controlled/uncontrolled state without a dependency.
- `cx` — conditional class names.
- `slugify` — stable heading ids.

## Styling

All visual decisions resolve to CSS custom properties. Override them at any level:

```css
:root {
  --fr-accent: #047857;
  --fr-font-sans: "Your Face", system-ui, sans-serif;
}

.dense-view {
  --fr-control-md: 2rem;   /* tighter buttons, inputs, and selects */
}
```

No font files ship with the library. `--fr-font-sans` defaults to the platform UI face, so a copied component renders correctly before you make any typographic decision.

The Tailwind and StyleX flavors read the same custom properties, so an override here retunes all three: `theme.css` maps each token onto a Tailwind theme name, and `tokens.stylex.ts` declares each one with `stylex.defineVars`. Nothing in either flavor is a second source of truth.

Themes are attribute-scoped, so a subtree can be forced:

```html
<html data-theme="dark">
```

```tsx
<div data-theme="inverse">…</div>
```

## Design rules the library enforces

- `--fr-radius` is `0` and every component uses it. There are no rounded corners anywhere.
- Edges are 1px rules; the single shadow has no blur.
- One accent colour, reserved for interaction — focus, checked state, links, active markers. `--fr-accent-bright` is the same hue held back for ornament only; it does not clear AA, so it never carries text.
- Labels are required props on form controls. There is no way to render an input without an accessible name except by supplying `aria-label` yourself.
- `error` sets `aria-invalid`, links the message by `aria-describedby`, and announces it in a `role="alert"` region.

## Requirements

React 19+, and a bundler that supports CSS `@import` and custom properties (Next.js, Vite, Remix, Parcel).

The CSS Modules flavor also needs CSS Modules, which those bundlers support out of the box. The Tailwind flavor needs Tailwind CSS 4; the StyleX flavor needs `@stylexjs/stylex` and its compiler. Those are the reader's dependencies, not this package's — the library itself ships no runtime dependency.

## License

MIT.
