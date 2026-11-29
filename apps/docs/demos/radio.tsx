"use client";

import { useState } from "react";
import { Radio, RadioGroup } from "@frontend-recipes/ui";

export function RadioBasic(): React.JSX.Element {
  const [value, setValue] = useState("team");
  return (
    <div style={{ maxWidth: "22rem" }}>
      <RadioGroup
        label="Plan"
        value={value}
        onValueChange={setValue}
        hint="Change at any time."
      >
        <Radio value="free" label="Free" hint="One workspace" />
        <Radio value="team" label="Team" hint="Unlimited workspaces" />
        <Radio value="scale" label="Scale" hint="SSO and audit logs" />
      </RadioGroup>
    </div>
  );
}

export function RadioHorizontal(): React.JSX.Element {
  const [value, setValue] = useState("monthly");
  return (
    <RadioGroup
      label="Billing period"
      value={value}
      onValueChange={setValue}
      direction="horizontal"
    >
      <Radio value="monthly" label="Monthly" />
      <Radio value="yearly" label="Yearly" hint="Save 20%" />
    </RadioGroup>
  );
}

export function RadioStates(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-5)", maxWidth: "22rem" }}>
      <RadioGroup label="Disabled group" defaultValue="a" disabled>
        <Radio value="a" label="Option A" />
        <Radio value="b" label="Option B" />
      </RadioGroup>
      <RadioGroup label="With an error" defaultValue="a" error="Choose a shipping method.">
        <Radio value="a" label="Standard" />
        <Radio value="b" label="Express" />
      </RadioGroup>
    </div>
  );
}
