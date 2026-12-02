import { readFile, readdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { compile } from "tailwindcss";
import { describe, expect, it } from "vitest";

// A class string is invisible to TypeScript, so a typo ships unless something
// compiles it. Tailwind 4 compiles in-process, so every class can be checked.
const require = createRequire(import.meta.url);
const TW_ROOT = path
  .dirname(require.resolve("tailwindcss/package.json"))
  .replace(/\/package\.json$/, "");
const FLAVOR = path.join(import.meta.dirname, "tailwind");
const COMPONENTS = path.join(FLAVOR, "components");

// `compile` resolves imports through the host and this test is not a bundler, so
// the one local import is inlined by hand.
async function flavorSource(): Promise<string> {
  const theme = await readFile(path.join(FLAVOR, "styles/theme.css"), "utf8");
  const tokens = await readFile(path.join(FLAVOR, "styles/tokens.css"), "utf8");
  return theme
    .replace(
      '@import "./tokens.css" layer(base);',
      `@layer base {\n${tokens}\n}`,
    )
    // No filesystem scan here: the candidates come from the test, not from disk.
    .replace(/^@source .*$/gm, "");
}

const twFile = (name: string) => path.join(TW_ROOT, name);

// Tailwind escapes these characters in a selector, so matching the output means
// applying the same set; a literal `includes` would miss a working class.
function escapeClassName(className: string): string {
  return className.replace(/[.[\]():/%&>+~*='"]/g, "\\$&");
}

async function compiler() {
  const source = `@import "tailwindcss";\n${await flavorSource()}`;
  return compile(source, {
    base: FLAVOR,
    async loadStylesheet(id: string) {
      if (id === "tailwindcss") {
        return {
          path: twFile("index.css"),
          base: TW_ROOT,
          content: await readFile(twFile("index.css"), "utf8"),
        };
      }
      const match = id.match(/^tailwindcss\/(.+\.css)$/);
      if (match) {
        const file = twFile(match[1]!);
        return {
          path: file,
          base: TW_ROOT,
          content: await readFile(file, "utf8"),
        };
      }
      throw new Error(`Unexpected stylesheet import in the test: ${id}`);
    },
    loadModule() {
      throw new Error("No JavaScript Tailwind plugins are used.");
    },
  });
}

// Quoted strings are filtered by shape to drop `fr-*` hooks, prop names used as
// values, and hyphenless words. A mistyped class keeps its hyphens, so it fails.
const BARE_UTILITIES = new Set([
  "flex", "grid", "block", "inline", "inline-flex", "inline-grid", "contents",
  "hidden", "relative", "absolute", "fixed", "sticky", "static",
  "border", "uppercase", "lowercase", "capitalize", "truncate", "italic",
  "underline", "antialiased", "collapse", "invisible", "visible",
  "grow", "shrink", "transform", "transition", "container", "isolate",
  "resize", "appearance", "outline", "ring", "shadow",
]);

const NOT_A_CLASS = new Set(["react-dom", "use-client"]);

function classNamesIn(source: string): string[] {
  const found = new Set<string>();

  for (const match of source.matchAll(/"([^"\\\n]*)"/g)) {
    for (const token of match[1]!.split(/\s+/)) {
      if (!token) continue;
      if (NOT_A_CLASS.has(token)) continue;
      if (token.startsWith("fr-")) continue;
      if (/^(aria|data|role|type|input|name|id|href|viewBox)-[a-z]+$/.test(token)) {
        continue;
      }
      const isUtilityShape = token.includes("-") || BARE_UTILITIES.has(token);
      if (!isUtilityShape) continue;
      // Drops prose, CSS declarations, and identifiers.
      if (!/^[a-z0-9:.[\]()/&>_%*+~=,'!-]+$/i.test(token)) continue;
      found.add(token);
    }
  }

  return [...found];
}

async function componentFiles(): Promise<string[]> {
  const entries = await readdir(COMPONENTS, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries.filter((child) => child.isDirectory())) {
    const dir = path.join(COMPONENTS, entry.name);
    for (const child of await readdir(dir)) {
      if (child.endsWith(".tsx")) files.push(path.join(dir, child));
    }
  }
  return files;
}

describe("tailwind flavor compiles", () => {
  it("theme.css gives every colour a Tailwind name", async () => {
    const source = await flavorSource();
    const names = [
      "paper",
      "surface",
      "sunken",
      "ink",
      "muted",
      "subtle",
      "rule",
      "rule-soft",
      "accent",
      "accent-ink",
      "accent-soft",
      "accent-hover",
      "accent-bright",
      "danger",
      "danger-ink",
      "danger-soft",
      "success",
      "success-soft",
      "warning",
      "warning-soft",
      "disabled",
      "disabled-ink",
    ];
    for (const name of names) {
      expect(source, `--color-${name} is missing from @theme`).toContain(
        `--color-${name}:`,
      );
    }
  });

  it("emits a rule for every class the components use", async () => {
    const files = await componentFiles();

    const candidates = new Set(
      (
        await Promise.all(
          files.map(async (file) => classNamesIn(await readFile(file, "utf8"))),
        )
      ).flat(),
    );

    /* A fresh compiler per candidate: `build` accumulates, and a typo compiles
       to the same output as no class at all, so the selector is what gets
       checked rather than whether `build` succeeded. */
    const missing: string[] = [];
    for (const candidate of candidates) {
      const css = (await compiler()).build([candidate]);
      const selector = `.${escapeClassName(candidate)}`;
      if (!css.includes(selector)) missing.push(candidate);
    }

    expect(missing).toEqual([]);
  });

  it("names only colours that exist in the theme", async () => {
    const source = await flavorSource();
    const defined = new Set(
      [...source.matchAll(/--color-([a-z-]+):/g)].map((match) => match[1]!),
    );

    /* `border-b`, `text-small`, and `text-nano` share the colour prefixes but
       read from the border-width and font-size namespaces, so the segment after
       the prefix is checked against a blocklist rather than assumed to be one. */
    const NOT_A_COLOUR = new Set([
      "b", "t", "l", "r", "x", "y", "s", "e",
      "0", "1", "2", "4", "8",
      "collapse", "separate", "solid", "dashed", "dotted", "double", "hidden",
      "none", "transparent", "current",
      "nano", "micro", "small", "body", "h1", "h2", "h3", "display",
      "base", "xs", "sm", "md", "lg", "xl",
      "left", "right", "center", "justify", "start", "end", "wrap", "nowrap",
      "ellipsis", "clip", "balance", "pretty",
    ]);

    const offenders: string[] = [];

    for (const file of await componentFiles()) {
      const source_ = await readFile(file, "utf8");
      for (const token of classNamesIn(source_)) {
        // `border-b-rule` is border-side + colour; `bg-rule` is a colour alone.
        // Only the trailing segment names a colour in either shape.
        const match = token.match(
          /^(?:bg|text|border|divide|ring|outline|fill|stroke)(?:-[btrxyse])?-(?!\d)([a-z]+(?:-[a-z]+)*)$/,
        );
        const name = match?.[1];
        if (!name || NOT_A_COLOUR.has(name)) continue;
        if (!defined.has(name)) {
          offenders.push(`${path.basename(file)}: ${token}`);
        }
      }
    }

    expect(offenders).toEqual([]);
  });
});
