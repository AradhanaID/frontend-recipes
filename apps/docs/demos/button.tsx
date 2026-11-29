"use client";

import { useState } from "react";
import { Button } from "@frontend-recipes/ui";

const ArrowIcon = (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const PlusIcon = (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export function ButtonVariants(): React.JSX.Element {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--fr-space-3)" }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </div>
  );
}

export function ButtonSizes(): React.JSX.Element {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--fr-space-3)",
      }}
    >
      <Button size="sm" variant="primary">
        Small
      </Button>
      <Button size="md" variant="primary">
        Medium
      </Button>
      <Button size="lg" variant="primary">
        Large
      </Button>
    </div>
  );
}

export function ButtonIcons(): React.JSX.Element {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--fr-space-3)" }}>
      <Button variant="primary" iconStart={PlusIcon}>
        New recipe
      </Button>
      <Button variant="secondary" iconEnd={ArrowIcon}>
        Continue
      </Button>
      <Button variant="ghost" iconStart={PlusIcon} aria-label="Add" />
    </div>
  );
}

export function ButtonStates(): React.JSX.Element {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--fr-space-3)" }}>
      <Button variant="primary" disabled>
        Disabled
      </Button>
      <Button variant="secondary" disabled>
        Disabled
      </Button>
      <Button variant="primary" loading>
        Saving
      </Button>
      <Button variant="secondary" loading>
        Loading
      </Button>
    </div>
  );
}

/** Loading on click, with the label held so the button keeps its width. */
export function ButtonLoadingDemo(): React.JSX.Element {
  const [loading, setLoading] = useState(false);

  return (
    <Button
      variant="primary"
      loading={loading}
      onClick={() => {
        setLoading(true);
        window.setTimeout(() => setLoading(false), 1600);
      }}
    >
      {loading ? "Deploying" : "Deploy"}
    </Button>
  );
}

export function ButtonFullWidth(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-2)", maxWidth: "20rem" }}>
      <Button variant="primary" fullWidth>
        Save changes
      </Button>
      <Button variant="secondary" fullWidth>
        Discard
      </Button>
    </div>
  );
}
