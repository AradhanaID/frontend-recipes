"use client";

import { useState } from "react";
import { Switch } from "@frontend-recipes/ui";

export function SwitchBasic(): React.JSX.Element {
  const [on, setOn] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-4)" }}>
      <Switch
        id="sw-1"
        label="Email notifications"
        hint="Sent to your account address."
        checked={on}
        onChange={(event) => setOn(event.target.checked)}
      />
      <Switch id="sw-2" label="Dark mode" />
    </div>
  );
}

export function SwitchLabelStart(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-3)", maxWidth: "22rem" }}>
      <Switch
        id="sw-3"
        label="Allow public access"
        labelPosition="start"
        defaultChecked
        style={{ width: "100%", justifyContent: "space-between" }}
      />
    </div>
  );
}

export function SwitchStates(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-3)" }}>
      <Switch id="sw-4" label="Off" />
      <Switch id="sw-5" label="On" defaultChecked />
      <Switch id="sw-6" label="Disabled and off" disabled />
      <Switch id="sw-7" label="Disabled and on" disabled defaultChecked />
    </div>
  );
}
