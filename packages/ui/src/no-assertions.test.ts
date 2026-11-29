import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Import aliases are exempt: `import { Badge as BadgeCss }` renames a binding
// and asserts nothing, and the parity test needs them.
const REPO_ROOT = path.resolve(import.meta.dirname, "../../../");

const SKIP = new Set(["node_modules", ".next", "dist", ".git"]);

async function sourceFiles(directory: string): Promise<string[]> {
  const out: string[] = [];

  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch {
    // One unreadable folder should not fail an assertion about the others.
    return out;
  }

  for (const entry of entries) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await sourceFiles(full)));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      out.push(full);
    }
  }

  return out;
}

// Comments and strings are stripped because the repo is full of prose with "as";
// imports go because an alias is the only `as` one can contain.
function codeOnly(source: string): string {
  const withoutComments = source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/[^\n]*/g, "")
    .replace(/"(?:[^"\\]|\\.)*"/g, '""')
    .replace(/'(?:[^'\\]|\\.)*'/g, "''")
    .replace(/`(?:[^`\\]|\\.)*`/g, "``");

  const lines = withoutComments.split("\n");
  const kept: string[] = [];
  let insideImport = false;

  for (const line of lines) {
    if (/^\s*import\b/.test(line)) {
      insideImport = !line.includes(";");
      continue;
    }
    if (insideImport) {
      if (line.includes(";")) insideImport = false;
      continue;
    }
    kept.push(line);
  }

  return kept.join("\n");
}

describe("no type assertions in the codebase", () => {
  it("uses no `as const`, `as unknown`, or `as Type`", async () => {
    const offenders: string[] = [];

    for (const file of await sourceFiles(REPO_ROOT)) {
      const code = codeOnly(await readFile(file, "utf8"));
      const relative = path.relative(REPO_ROOT, file);

      for (const match of code.matchAll(
        /(?<![\w$.])[\w$)\]]+\s+as\s+(?:const|unknown|[A-Z({])/g,
      )) {
        offenders.push(`${relative}: ${match[0]}`);
      }
    }

    expect(offenders).toEqual([]);
  });
});
