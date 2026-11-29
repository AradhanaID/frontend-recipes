import { describe, expect, it } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useControllableState } from "./useControllableState";
import { cx } from "./cx";
import { slugify } from "./slug";

describe("cx", () => {
  it("joins truthy class names and drops falsey ones", () => {
    expect(cx("a", false, null, undefined, "b", "")).toBe("a b");
  });

  it("returns an empty string when nothing is truthy", () => {
    expect(cx(false, null, undefined)).toBe("");
  });
});

describe("slugify", () => {
  it("produces stable fragments for headings", () => {
    expect(slugify("Spacing & Layout")).toBe("spacing-layout");
    expect(slugify("  Card / Header ")).toBe("card-header");
    expect(slugify("Don't do this")).toBe("dont-do-this");
  });
});

describe("useControllableState", () => {
  it("manages its own state when uncontrolled", () => {
    const { result } = renderHook(() =>
      useControllableState({ defaultValue: "a" }),
    );

    expect(result.current.value).toBe("a");
    act(() => result.current.setValue("b"));
    expect(result.current.value).toBe("b");
  });

  it("supports functional updates", () => {
    const { result } = renderHook(() =>
      useControllableState({ defaultValue: 1 }),
    );
    act(() => result.current.setValue((prev) => prev + 1));
    expect(result.current.value).toBe(2);
  });

  it("defers to the controlled value but still reports changes", () => {
    const seen: string[] = [];
    const { result, rerender } = renderHook(
      ({ value }: { value: string }) =>
        useControllableState({
          value,
          defaultValue: "a",
          onChange: (next) => seen.push(next),
        }),
      { initialProps: { value: "a" } },
    );

    act(() => result.current.setValue("b"));
    expect(seen).toEqual(["b"]);
    // The parent has not re-rendered with a new value, so the value is stable.
    expect(result.current.value).toBe("a");

    rerender({ value: "b" });
    expect(result.current.value).toBe("b");
  });

  it("does not emit when the value is unchanged", () => {
    const seen: string[] = [];
    const { result } = renderHook(() =>
      useControllableState({
        defaultValue: "a",
        onChange: (next) => seen.push(next),
      }),
    );
    act(() => result.current.setValue("a"));
    expect(seen).toEqual([]);
  });
});
