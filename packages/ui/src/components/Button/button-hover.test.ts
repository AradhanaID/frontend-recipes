import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/* The base layer styles bare anchors, and `a:hover` scores (0,1,1) — higher than
   any single class. A Button rendered with `href` is an anchor, so a variant that
   changes only the background on hover would have its label repainted by that
   base rule, to the very colour the background just became. These assertions
   read the stylesheets rather than computed styles: jsdom does not resolve the
   cascade across imported stylesheets, and the defect is in the rules. */

const from = (relativePath: string): string =>
  readFileSync(path.join(import.meta.dirname, relativePath), "utf8");

/** The declarations of one rule, by exact selector, braces excluded. */
function ruleBody(css: string, selector: string): string {
  // Comments are stripped first: a selector can follow one, and the braces in
  // prose would otherwise be read as rule boundaries.
  const source = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(`(?:^|\\})\\s*${escaped}\\s*\\{([^}]*)\\}`));
  if (!match) throw new Error(`no rule for ${selector}`);
  return match[1]!;
}

/** The custom property a declaration assigns, e.g. `--fr-accent-ink`. */
function colourOf(body: string, property: "color" | "background"): string {
  const match = body.match(
    new RegExp(`(?:^|;)\\s*${property}\\s*:\\s*var\\((--[\\w-]+)\\)`),
  );
  if (!match) throw new Error(`no ${property} declaration in: ${body.trim()}`);
  return match[1]!;
}

const VARIANTS = ["primary", "secondary", "ghost", "danger"];

describe("link buttons keep their label legible on hover", () => {
  // canonical tree and the CSS Modules flavor are the two that ship a base
  // anchor rule; the Tailwind and StyleX trees carry no global `a:hover`.
  const trees = [
    {
      name: "canonical",
      css: from("./button.css"),
      selector: (variant: string) => `.fr-button--${variant}:hover:not(:disabled)`,
    },
    {
      name: "css-modules",
      css: from("../../flavors/css-modules/components/Button/button.module.css"),
      selector: (variant: string) => `.variant${variant[0]!.toUpperCase()}${variant.slice(1)}:hover:not(:disabled)`,
    },
  ];

  for (const tree of trees) {
    describe(tree.name, () => {
      for (const variant of VARIANTS) {
        it(`${variant} keeps its label off its own background on hover`, () => {
          const hover = ruleBody(tree.css, tree.selector(variant));

          // Declaring `color` is the whole fix: without it the base anchor rule
          // wins and repaints the label to `--fr-accent-hover`.
          const label = colourOf(hover, "color");
          const background = colourOf(hover, "background");

          expect(label).not.toBe(background);
        });
      }
    });
  }
});
