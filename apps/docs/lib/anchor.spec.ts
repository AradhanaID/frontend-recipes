import { describe, expect, it } from "vitest";
import { anchorUrl } from "./anchor";

describe("anchorUrl", () => {
  it("adds the heading hash to the current page", () => {
    expect(anchorUrl("https://recipes.dev/docs/components/button", "variants")).toBe(
      "https://recipes.dev/docs/components/button#variants",
    );
  });

  it("keeps the query string the reader arrived with", () => {
    expect(anchorUrl("https://recipes.dev/docs?flavor=tailwind", "sizes")).toBe(
      "https://recipes.dev/docs?flavor=tailwind#sizes",
    );
  });

  it("replaces a hash already in the address bar", () => {
    expect(anchorUrl("https://recipes.dev/docs#props", "accessibility")).toBe(
      "https://recipes.dev/docs#accessibility",
    );
  });
});
