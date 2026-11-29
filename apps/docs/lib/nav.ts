// The sidebar, pager, and mobile nav all read this array, so a page cannot
// appear in one and be missing from another. Array order is page order.

export interface NavItem {
  title: string;
  href: string;
  /** Used in the sidebar and the page header; kept short. */
  summary?: string;
  /** One line on what the component is for. Drives the landing page index. */
  role?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    title: "Getting started",
    items: [
      {
        title: "Introduction",
        href: "/docs",
        summary: "What Frontend Recipes is, and what it refuses to be.",
      },
      {
        title: "Installation",
        href: "/docs/installation",
        summary: "Copy the files and import them by path.",
      },
      {
        title: "Quick start",
        href: "/docs/quick-start",
        summary: "Build a small form and dialog in five minutes.",
      },
    ],
  },
  {
    title: "Foundations",
    items: [
      {
        title: "Principles",
        href: "/docs/principles",
        summary: "The rules the library is built on.",
      },
      {
        title: "Color",
        href: "/docs/color",
        summary: "Paper, ink, and one accent reserved for interaction.",
      },
      {
        title: "Typography",
        href: "/docs/typography",
        summary: "The type scale, and how to set your own face.",
      },
      {
        title: "Spacing & layout",
        href: "/docs/spacing",
        summary: "A 4px scale and ruled columns.",
      },
      {
        title: "Theming",
        href: "/docs/theming",
        summary: "Custom properties, dark mode, and inverse regions.",
      },
    ],
  },
  {
    title: "Components",
    items: [
      { title: "Badge", href: "/docs/components/badge", role: "Status marker" },
      { title: "Button", href: "/docs/components/button", role: "Actions, four weights" },
      { title: "Card", href: "/docs/components/card", role: "A ruled cell" },
      { title: "Checkbox", href: "/docs/components/checkbox", role: "Independent choices" },
      { title: "Dialog", href: "/docs/components/dialog", role: "Modal decisions" },
      { title: "Input", href: "/docs/components/input", role: "Single-line text" },
      { title: "Radio", href: "/docs/components/radio", role: "One from a small set" },
      { title: "Select", href: "/docs/components/select", role: "Native dropdown" },
      { title: "Switch", href: "/docs/components/switch", role: "Immediate on/off" },
      { title: "Table", href: "/docs/components/table", role: "Ruled data grid" },
      { title: "Tabs", href: "/docs/components/tabs", role: "Sibling views" },
      { title: "Textarea", href: "/docs/components/textarea", role: "Multi-line text" },
    ],
  },
  {
    title: "Guides",
    items: [
      {
        title: "Adding a component",
        href: "/docs/guides/adding-a-component",
        summary: "The conventions every new component must follow.",
      },
    ],
  },
];

/** Flat, ordered list of every page — used for previous/next links. */
export const flatNav: NavItem[] = navGroups.flatMap((group) => group.items);

export function getAdjacent(href: string): {
  previous: NavItem | null;
  next: NavItem | null;
} {
  const index = flatNav.findIndex((item) => item.href === href);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? (flatNav[index - 1] ?? null) : null,
    next: index < flatNav.length - 1 ? (flatNav[index + 1] ?? null) : null,
  };
}

export function getCurrent(href: string): NavItem | null {
  return flatNav.find((item) => item.href === href) ?? null;
}
