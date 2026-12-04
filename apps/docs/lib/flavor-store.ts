import { createStore } from "zustand/vanilla";
import type { FlavorId } from "./flavors";
import { FLAVORS } from "./flavors";

export const FLAVOR_STORAGE_KEY = "fr-flavor";

export const DEFAULT_FLAVOR: FlavorId = "tailwind";

const flavorIds = new Set<string>(FLAVORS.map((flavor) => flavor.id));

export function isFlavorId(
  value: string | null | undefined,
): value is FlavorId {
  return value !== null && value !== undefined && flavorIds.has(value);
}

export interface FlavorStore {
  flavor: FlavorId;
  setFlavor: (next: FlavorId) => void;
}

export const flavorStore = createStore<FlavorStore>()((set) => ({
  flavor: DEFAULT_FLAVOR,
  setFlavor: (next) => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.flavor = next;
      try {
        localStorage.setItem(FLAVOR_STORAGE_KEY, next);
      } catch {
        // Storage can be blocked; the choice still applies to this page.
      }
    }
    set({ flavor: next });
  },
}));

// The head script already applied the stored flavor to <html>, so the DOM is
// the truth at first render. getInitialState stays at DEFAULT_FLAVOR — what
// the server rendered — so hydration matches before React reads the real value.
if (typeof document !== "undefined") {
  const applied = document.documentElement.dataset.flavor;
  if (isFlavorId(applied)) flavorStore.setState({ flavor: applied });
}
