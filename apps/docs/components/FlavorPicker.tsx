"use client";

import { useId } from "react";
import { useStore } from "zustand";
import { flavorStore } from "@/lib/flavor-store";
import { FLAVORS } from "@/lib/flavors";

// The labels name their own stylesheets, so no visible heading is needed; the
// radiogroup keeps an accessible name for the three radios inside it.
export function FlavorPicker(): React.JSX.Element {
  const selected = useStore(flavorStore, (state) => state.flavor);
  const setFlavor = useStore(flavorStore, (state) => state.setFlavor);
  const groupName = useId();

  return (
    <div
      className="flavor"
      role="radiogroup"
      aria-label="Styling flavor"
    >
      {FLAVORS.map((flavor) => (
        <label
          key={flavor.id}
          className={
            flavor.id === selected
              ? "flavor__segment flavor__segment--active"
              : "flavor__segment"
          }
        >
          <input
            type="radio"
            name={groupName}
            value={flavor.id}
            checked={flavor.id === selected}
            onChange={() => setFlavor(flavor.id)}
            className="fr-visually-hidden"
          />
          {flavor.label}
        </label>
      ))}
    </div>
  );
}
