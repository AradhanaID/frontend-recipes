import { describe, expect, it, beforeEach } from "vitest";
import { DEFAULT_FLAVOR, FLAVOR_STORAGE_KEY, flavorStore, isFlavorId } from "./flavor-store";
import { FLAVORS } from "./flavors";

// The head script writes this key as a bare string, so the store must write the
// same shape; a JSON envelope here would silently stop the choice persisting.
describe("flavor store", () => {
  beforeEach(() => {
    flavorStore.setState({ flavor: DEFAULT_FLAVOR });
  });

  it("starts on a flavor that the picker can render", () => {
    expect(FLAVORS.map((flavor) => flavor.id)).toContain(DEFAULT_FLAVOR);
  });

  it("accepts the three stored ids and nothing else", () => {
    for (const flavor of FLAVORS) {
      expect(isFlavorId(flavor.id)).toBe(true);
    }
    expect(isFlavorId("")).toBe(false);
    expect(isFlavorId("bootstrap")).toBe(false);
    expect(isFlavorId(null)).toBe(false);
    expect(isFlavorId(undefined)).toBe(false);
  });

  it("moves to the selected flavor", () => {
    flavorStore.getState().setFlavor("stylex");

    expect(flavorStore.getState().flavor).toBe("stylex");
  });

  it("keeps the initial state at the default so hydration matches the server", () => {
    // getInitialState is what React renders before hydration; setState above
    // must not move it, or the first client paint disagrees with the HTML.
    expect(flavorStore.getInitialState().flavor).toBe(DEFAULT_FLAVOR);
  });

  it("names the storage key the head script reads", () => {
    expect(FLAVOR_STORAGE_KEY).toBe("fr-flavor");
  });
});
