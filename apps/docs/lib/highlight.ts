import { createHighlighter, type Highlighter } from "shiki";
import { frTheme } from "./code-theme";

// One highlighter for the build, since Shiki loads a grammar per language. The
// list is closed, so an unknown label falls back to plain text at runtime.
const LANGUAGES = ["tsx", "ts", "css", "bash", "html", "mdx", "json"];

/** What a caller passes: anything a fenced block might be labelled. */
const ALIASES: Record<string, string> = {
  js: "tsx",
  jsx: "tsx",
  javascript: "tsx",
  typescript: "ts",
  sh: "bash",
  shell: "bash",
  console: "bash",
  text: "text",
  plaintext: "text",
};

let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter(): Promise<Highlighter> {
  highlighterPromise ??= createHighlighter({
    themes: [frTheme],
    langs: LANGUAGES,
  });
  return highlighterPromise;
}

/** A fenced-block label resolved to a grammar this build has loaded. */
export function normalizeLanguage(language: string): string {
  const key = language.toLowerCase();
  const mapped = ALIASES[key] ?? key;
  return LANGUAGES.includes(mapped) ? mapped : "text";
}

// A string, not a React tree, because that is what Shiki produces. `text` and
// unknown labels are escaped plain text, so a block is never lost.
export async function highlight(
  code: string,
  language: string,
): Promise<string> {
  const lang = normalizeLanguage(language);

  if (lang === "text") {
    return `<pre class="shiki shiki--plain"><code>${escapeHtml(code)}</code></pre>`;
  }

  const highlighter = await getHighlighter();
  return highlighter.codeToHtml(code, {
    lang,
    theme: frTheme.name,
    // Every line is its own element, so the stylesheet can number or wrap them
    // without the highlighter having to care.
    transformers: [
      {
        line(node, line) {
          node.properties["data-line"] = String(line);
        },
      },
    ],
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
