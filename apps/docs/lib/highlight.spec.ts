import { describe, expect, it } from "vitest";
import { highlight, normalizeLanguage } from "./highlight";

// CodeBlock injects this string with `dangerouslySetInnerHTML`, so a mistake
// here is markup injection. The paths that bypass the tokenizer matter most.
describe("highlight", () => {
  it("tokenizes TSX into spans coloured by tokens", async () => {
    const html = await highlight('const greeting: string = "hello";', "tsx");

    expect(html).toContain('class="shiki');
    // The theme emits custom-property references, so a highlighted page cannot
    // introduce a colour tokens.css does not define.
    expect(html).toContain("var(--fr-");
    expect(html).not.toMatch(/color:\s*#[0-9a-f]{3,8}/i);
  });

  it("marks each line so the stylesheet can address it", async () => {
    const html = await highlight("const a = 1;\nconst b = 2;", "tsx");
    expect(html).toContain('data-line="1"');
    expect(html).toContain('data-line="2"');
  });

  it("escapes markup in a plain-text block rather than emitting it", async () => {
    const html = await highlight("<script>alert(1)</script>", "text");

    expect(html).toContain("&lt;script&gt;");
    expect(html).not.toContain("<script>");
  });

  it("escapes markup for an unknown language, which falls back to plain text", async () => {
    const html = await highlight("<img onerror=alert(1)>", "not-a-language");

    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;img");
  });

  it("normalizes the labels a fenced block might use", () => {
    expect(normalizeLanguage("TSX")).toBe("tsx");
    expect(normalizeLanguage("js")).toBe("tsx");
    expect(normalizeLanguage("javascript")).toBe("tsx");
    expect(normalizeLanguage("sh")).toBe("bash");
    expect(normalizeLanguage("shell")).toBe("bash");
    expect(normalizeLanguage("brainfuck")).toBe("text");
  });
});
