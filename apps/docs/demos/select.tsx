"use client";

import { Select } from "@frontend-recipes/ui";

const frameworks = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
  { value: "solid", label: "Solidjs", disabled: true },
];

export function SelectBasic(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-4)", maxWidth: "22rem" }}>
      <Select
        label="Framework"
        defaultValue="react"
        options={frameworks}
        hint="Native select, restyled."
      />
      <Select
        label="Plan"
        placeholder="Choose a plan"
        defaultValue=""
        options={[
          { value: "free", label: "Free" },
          { value: "team", label: "Team" },
          { value: "scale", label: "Scale" },
        ]}
      />
    </div>
  );
}

export function SelectSizes(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-3)", maxWidth: "22rem" }}>
      <Select size="sm" label="Small" defaultValue="react" options={frameworks} />
      <Select size="md" label="Medium" defaultValue="react" options={frameworks} />
      <Select size="lg" label="Large" defaultValue="react" options={frameworks} />
    </div>
  );
}

export function SelectStates(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-4)", maxWidth: "22rem" }}>
      <Select
        label="With an error"
        defaultValue="react"
        options={frameworks}
        error="This framework is no longer supported."
      />
      <Select
        label="Disabled"
        defaultValue="react"
        options={frameworks}
        disabled
      />
    </div>
  );
}

export function SelectGrouped(): React.JSX.Element {
  return (
    <div style={{ maxWidth: "22rem" }}>
      <Select label="Region" defaultValue="jkt">
        <optgroup label="Asia Pacific">
          <option value="jkt">Jakarta</option>
          <option value="sin">Singapore</option>
          <option value="tyo">Tokyo</option>
        </optgroup>
        <optgroup label="Europe">
          <option value="fra">Frankfurt</option>
          <option value="dub">Dublin</option>
        </optgroup>
      </Select>
    </div>
  );
}
