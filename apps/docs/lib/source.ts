import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { highlight } from "./highlight";

/* Every read here happens at build time: the docs routes are statically
   rendered, so these reads run once while the site compiles and never at
   runtime. */

// The docs app can start from this directory or the workspace root, so the
// library is located by trying candidates rather than assuming a cwd.
function findSourceRoot(): string {
  const candidates = [
    path.resolve(process.cwd(), "packages/ui/src"),
    path.resolve(process.cwd(), "../../packages/ui/src"),
    path.resolve(process.cwd(), "../packages/ui/src"),
  ];
  const found = candidates.find((candidate) => existsSync(candidate));
  if (!found) {
    throw new Error(
      "Cannot find packages/ui/src. The copy blocks on the docs pages read the library directly.",
    );
  }
  return found;
}

const SOURCE_ROOT = findSourceRoot();

const languages: Record<string, string> = {
  ".tsx": "tsx",
  ".ts": "ts",
  ".css": "css",
};

function readSourceFile(root: string, relativePath: string): Promise<string> {
  // turbopackIgnore: build-time read of the library source, deliberately outside
  // this app. Tracing the whole tree into the server bundle is the wrong fix.
  return readFile(
    path.join(/*turbopackIgnore: true*/ SOURCE_ROOT, root, relativePath),
    "utf8",
  );
}

function listSourceDir(root: string, relativeDir: string): Promise<string[]> {
  // turbopackIgnore: see readSourceFile.
  return readdir(
    path.join(/*turbopackIgnore: true*/ SOURCE_ROOT, root, relativeDir),
  );
}

function sourceExists(root: string, relativePath: string): boolean {
  return existsSync(
    path.join(/*turbopackIgnore: true*/ SOURCE_ROOT, root, relativePath),
  );
}

export interface SourceFile {
  /** Where the file goes in the reader's project, e.g. "ui/internal/cx.ts". */
  target: string;
  language: string;
  /** Source text, trailing whitespace trimmed so the block has no blank tail. */
  content: string;
  /** Shiki's highlighted markup for `content`, produced at build time. */
  html: string;
}

async function load(root: string, relativePath: string): Promise<SourceFile> {
  const content = (await readSourceFile(root, relativePath)).replace(/\s+$/, "");
  const language = languages[path.extname(relativePath)] ?? "text";
  return {
    target: `ui/${relativePath}`,
    language,
    content,
    html: await highlight(content, language),
  };
}

/** Read files given as paths relative to the flavor root. */
export function readSource(
  root: string,
  files: string[],
): Promise<SourceFile[]> {
  return Promise.all(files.map((file) => load(root, file)));
}

/** `../../internal/cx` in `components/Button/Button.tsx` → `internal/cx`. */
function relativeImports(source: string, fromFile: string): string[] {
  return [...source.matchAll(/from\s+"(\.[^"]+)"/g)].map((match) =>
    path
      .normalize(path.join(path.dirname(fromFile), match[1]!))
      .replace(/\.(tsx|ts|css)$/, ""),
  );
}

/** A module specifier without its extension, resolved to a file on disk. */
function resolveModule(root: string, specifier: string): string | null {
  for (const suffix of [".tsx", ".ts", "/index.ts"]) {
    const candidate = `${specifier}${suffix}`;
    if (sourceExists(root, candidate)) return candidate;
  }
  return null;
}

/** The stylesheet that lives beside a component, if any. */
async function siblingStyles(
  root: string,
  file: string,
): Promise<string | null> {
  const dir = path.dirname(file);
  if (!dir.startsWith("components/")) return null;
  const entries = await listSourceDir(root, dir);
  const css = entries.find((entry) => entry.endsWith(".css"));
  return css ? path.join(dir, css) : null;
}

// Read from the file so the import line a page prints cannot name something
// that is not exported, or omit something that is.
function exportsOf(source: string): string[] {
  return [...source.matchAll(/^export (?:const|function) (\w+)/gm)].map(
    (match) => match[1]!,
  );
}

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
    id: "css-modules",
    label: "CSS Modules",
    requires: "Nothing. Any bundler that understands .module.css.",
  },
  {
    id: "tailwind",
    label: "Tailwind",
    requires: "Tailwind CSS 4, with no config file.",
  },
  {
    id: "stylex",
    label: "StyleX",
    requires: "@stylexjs/stylex, plus the StyleX compiler in your build.",
  },
];

interface FlavorDefinition extends FlavorMeta {
  /** Directory under packages/ui/src that holds this flavor's tree. */
  root: string;
  /** Files every component shares, relative to the flavor root. */
  shared: string[];
  /** Paragraph above the file list. */
  lead: (fileCount: number) => string;
  /** Paragraph above the collapsed shared files. */
  sharedNote: string;
  /** Import instructions, printed after the shared files. */
  wiring: (args: { root: string; primary: string }) => string;
  /** A stylesheet step, when the flavor has one. CSS, printed above `wiring`. */
  wiringCss?: (args: { root: string }) => string;
}

const DEFINITIONS: Record<FlavorId, FlavorDefinition> = {
  "css-modules": {
    id: "css-modules",
    label: "CSS Modules",
    requires: "Nothing. Any bundler that understands .module.css.",
    root: "flavors/css-modules",
    shared: ["styles/tokens.css", "styles/base.css"],
    lead: (fileCount) =>
      `This is the component, complete. Copy the ${
        fileCount === 1 ? "file" : "files"
      } below into a ui/ folder at your project root and keep the folder structure — the imports between them are relative, so the paths have to come along. Each component imports its own .module.css, so its class names are scoped to it and cannot collide with your application's.`,
    sharedNote:
      "Every component reads from these two files. Copy them once, on your first component, and reuse them thereafter.",
    wiringCss: () => `/* app/layout.tsx — once, before your own CSS */
import "../ui/styles/tokens.css";
import "../ui/styles/base.css";`,
    wiring: ({ root, primary }) => `// app/page.tsx
"use client";

import { ${primary} } from "../ui/components/${root}/${root}";`,
  },

  tailwind: {
    id: "tailwind",
    label: "Tailwind",
    requires: "Tailwind CSS 4, with no config file.",
    root: "flavors/tailwind",
    shared: ["styles/theme.css", "styles/tokens.css"],
    lead: (fileCount) =>
      `This is the component, complete. Copy the ${
        fileCount === 1 ? "file" : "files"
      } below into a ui/ folder at your project root and keep the folder structure — the imports between them are relative, so the paths have to come along. There is no stylesheet beside a component: every visual decision is a utility class in the .tsx file, and every class resolves to a token named in theme.css.`,
    sharedNote:
      "theme.css maps this library's tokens onto Tailwind's theme and tells Tailwind where to look for the class names; tokens.css holds the values it maps, and stays the place you override them. Copy both once, on your first component.",
    wiringCss: () => `/* app/globals.css — once */
@import "tailwindcss";
@import "../ui/styles/theme.css";`,
    wiring: ({ root, primary }) => `// app/page.tsx
"use client";

import { ${primary} } from "../ui/components/${root}/${root}";`,
  },

  stylex: {
    id: "stylex",
    label: "StyleX",
    requires: "@stylexjs/stylex, plus the StyleX compiler in your build.",
    root: "flavors/stylex",
    shared: ["styles/tokens.stylex.ts"],
    lead: (fileCount) =>
      `This is the component, complete. Copy the ${
        fileCount === 1 ? "file" : "files"
      } below into a ui/ folder at your project root and keep the folder structure — the imports between them are relative, so the paths have to come along. Styles are declared beside the component with stylex.create and applied with stylex.props, so there is no class name for you to keep in sync — and no stylesheet to import for a component.`,
    sharedNote:
      "tokens.stylex.ts declares every colour, size, and duration with stylex.defineVars, so a value is a real TypeScript import rather than a string. Copy it once, on your first component.",
    wiring: ({ root, primary }) => `npm install @stylexjs/stylex
# StyleX is compiled, not interpreted: add @stylexjs/babel-plugin
# (or your bundler's equivalent) to the build before this will run.

// app/page.tsx
"use client";

import { ${primary} } from "../ui/components/${root}/${root}";`,
  },
};

export interface FlavorSource {
  id: FlavorId;
  label: string;
  requires: string;
  /** Each requested component with its stylesheet, then its dependencies. */
  files: SourceFile[];
  /** Files every component shares: the token layer and the base layer. */
  shared: SourceFile[];
  /** Component stylesheets, relative to `ui/`, in the order they were found. */
  stylesheets: string[];
  /** Value exports of the first requested component, for the import line. */
  primary: string;
  lead: string;
  sharedNote: string;
  /** CSS text and its highlighted markup together, so the pair cannot part. */
  wiringCss?: { code: string; html: string };
  wiring: string;
  /** Highlighted markup for `wiring`. */
  wiringHtml: string;
}

// Each component with its stylesheet, then its imports. Shared files are
// de-duplicated, so Dialog plus Button prints Button once.
export async function readFlavorSource(
  flavor: FlavorId,
  components: string[],
): Promise<FlavorSource> {
  const definition = DEFINITIONS[flavor];
  const { root } = definition;

  const seen = new Set<string>();
  const stylesheets: string[] = [];
  const queued = components.map((name) => `components/${name}/${name}.tsx`);

  while (queued.length > 0) {
    const file = queued.shift()!;
    if (seen.has(file)) continue;
    seen.add(file);

    const styles = await siblingStyles(root, file);
    if (styles && !seen.has(styles)) {
      seen.add(styles);
      stylesheets.push(styles);
    }

    for (const specifier of relativeImports(
      await readSourceFile(root, file),
      file,
    )) {
      const resolved = resolveModule(root, specifier);
      if (resolved) queued.push(resolved);
    }
  }

  const shared = await readSource(root, definition.shared);
  const sharedTargets = new Set(shared.map((file) => file.target));
  // A shared file can also be imported by a component — StyleX's tokens are.
  // It is printed once, in the collapsed section, not twice.
  const files = (await readSource(root, [...seen])).filter(
    (file) => !sharedTargets.has(file.target),
  );

  const [rootComponent] = components;
  const primaryFile = files.find(
    (file) => file.target === `ui/components/${rootComponent}/${rootComponent}.tsx`,
  );

  const primary = exportsOf(primaryFile?.content ?? "").join(", ");

  const wiringCssText = definition.wiringCss?.({ root: rootComponent ?? "" });
  const wiring = definition.wiring({ root: rootComponent ?? "", primary });

  return {
    id: definition.id,
    label: definition.label,
    requires: definition.requires,
    files,
    shared,
    stylesheets,
    primary,
    lead: definition.lead(files.length),
    sharedNote: definition.sharedNote,
    wiringCss:
      wiringCssText === undefined
        ? undefined
        : {
            code: wiringCssText,
            html: await highlight(wiringCssText, "css"),
          },
    wiring,
    wiringHtml: await highlight(wiring, "tsx"),
  };
}

/** Every flavor, in switcher order. */
export function readComponentSource(
  components: string[],
): Promise<FlavorSource[]> {
  return Promise.all(
    FLAVORS.map((flavor) => readFlavorSource(flavor.id, components)),
  );
}
