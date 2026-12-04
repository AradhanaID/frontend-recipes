// Flavors are named here rather than in source.ts because the picker is a
// client component, and source.ts reads the filesystem at build time.

export type FlavorId = "css-modules" | "tailwind" | "stylex";

export interface FlavorMeta {
  id: FlavorId;
  /** Segment label in the switcher. */
  label: string;
  /** What the reader has to have installed, in one line. */
  requires: string;
}

export const FLAVORS: FlavorMeta[] = [
  {
    id: "tailwind",
    label: "Tailwind",
    requires: "Tailwind CSS 4, with no config file.",
  },
  {
    id: "css-modules",
    label: "CSS Modules",
    requires: "Nothing. Any bundler that understands .module.css.",
  },
  {
    id: "stylex",
    label: "StyleX",
    requires: "@stylexjs/stylex, plus the StyleX compiler in your build.",
  },
];
