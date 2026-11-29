"use client";

import { useState } from "react";
import { Tabs } from "@frontend-recipes/ui";

export function TabsBasic(): React.JSX.Element {
  return (
    <Tabs defaultValue="overview" aria-label="Recipe details">
      <Tabs.List>
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="usage">Usage</Tabs.Trigger>
        <Tabs.Trigger value="props">Props</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Panel value="overview">
        <p className="fr-field__hint" style={{ margin: 0 }}>
          The overview panel. Only the selected panel is in the DOM.
        </p>
      </Tabs.Panel>
      <Tabs.Panel value="usage">
        <p className="fr-field__hint" style={{ margin: 0 }}>
          The usage panel.
        </p>
      </Tabs.Panel>
      <Tabs.Panel value="props">
        <p className="fr-field__hint" style={{ margin: 0 }}>
          The props panel.
        </p>
      </Tabs.Panel>
    </Tabs>
  );
}

export function TabsWithCounts(): React.JSX.Element {
  return (
    <Tabs defaultValue="all" aria-label="Issues">
      <Tabs.List>
        <Tabs.Trigger value="all" count={24}>
          All
        </Tabs.Trigger>
        <Tabs.Trigger value="open" count={7}>
          Open
        </Tabs.Trigger>
        <Tabs.Trigger value="closed" count={17}>
          Closed
        </Tabs.Trigger>
        <Tabs.Trigger value="disabled" disabled>
          Archived
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Panel value="all">
        <p className="fr-field__hint" style={{ margin: 0 }}>
          24 issues.
        </p>
      </Tabs.Panel>
      <Tabs.Panel value="open">
        <p className="fr-field__hint" style={{ margin: 0 }}>
          7 open issues.
        </p>
      </Tabs.Panel>
      <Tabs.Panel value="closed">
        <p className="fr-field__hint" style={{ margin: 0 }}>
          17 closed issues.
        </p>
      </Tabs.Panel>
    </Tabs>
  );
}

export function TabsVertical(): React.JSX.Element {
  return (
    <Tabs defaultValue="general" orientation="vertical" aria-label="Settings">
      <Tabs.List>
        <Tabs.Trigger value="general">General</Tabs.Trigger>
        <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
        <Tabs.Trigger value="access">Access</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Panel value="general">
        <p className="fr-field__hint" style={{ margin: 0 }}>
          General settings. Arrow keys move down this list.
        </p>
      </Tabs.Panel>
      <Tabs.Panel value="billing">
        <p className="fr-field__hint" style={{ margin: 0 }}>
          Billing settings.
        </p>
      </Tabs.Panel>
      <Tabs.Panel value="access">
        <p className="fr-field__hint" style={{ margin: 0 }}>
          Access control.
        </p>
      </Tabs.Panel>
    </Tabs>
  );
}

/** Controlled tabs, with the selection mirrored outside the tablist. */
export function TabsControlled(): React.JSX.Element {
  const [value, setValue] = useState("one");
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-3)" }}>
      <Tabs value={value} onValueChange={setValue} defaultValue="one">
        <Tabs.List>
          <Tabs.Trigger value="one">One</Tabs.Trigger>
          <Tabs.Trigger value="two">Two</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Panel value="one">
          <p className="fr-field__hint" style={{ margin: 0 }}>
            Panel one.
          </p>
        </Tabs.Panel>
        <Tabs.Panel value="two">
          <p className="fr-field__hint" style={{ margin: 0 }}>
            Panel two.
          </p>
        </Tabs.Panel>
      </Tabs>
      <span className="fr-field__hint">Selected: {value}</span>
    </div>
  );
}
