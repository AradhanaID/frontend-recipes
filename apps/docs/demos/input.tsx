"use client";

import { useState } from "react";
import { Input } from "@frontend-recipes/ui";

const SearchIcon = (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2.5" y="2.5" width="8" height="8" stroke="currentColor" strokeWidth="1.4" />
    <path d="M9.5 9.5l3.5 3.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export function InputBasic(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-4)", maxWidth: "22rem" }}>
      <Input label="Full name" placeholder="Ada Lovelace" />
      <Input label="Email" type="email" placeholder="ada@example.com" hint="We never share this." />
    </div>
  );
}

export function InputStates(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-4)", maxWidth: "22rem" }}>
      <Input label="Required" required placeholder="Cannot be empty" />
      <Input label="Optional" optional placeholder="Optional" />
      <Input label="With a hint" hint="Lowercase, no spaces." placeholder="workspace-name" />
      <Input
        label="With an error"
        defaultValue="not-an-email"
        error="Enter a valid email address."
      />
      <Input label="Disabled" disabled defaultValue="Locked" />
    </div>
  );
}

export function InputSizes(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-3)", maxWidth: "22rem" }}>
      <Input size="sm" label="Small" placeholder="28px" />
      <Input size="md" label="Medium" placeholder="36px" />
      <Input size="lg" label="Large" placeholder="44px" />
    </div>
  );
}

export function InputIcons(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-4)", maxWidth: "22rem" }}>
      <Input label="Search" placeholder="Find a recipe" iconStart={SearchIcon} />
      <Input label="Amount" placeholder="0.00" iconStart={<span style={{ fontSize: 13 }}>$</span>} />
    </div>
  );
}

/** Live validation, so the error state is real rather than a static picture. */
export function InputValidation(): React.JSX.Element {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);

  const isValid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
  const showError = touched && !isValid;

  return (
    <div style={{ maxWidth: "22rem" }}>
      <Input
        label="Work email"
        type="email"
        placeholder="you@company.com"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onBlur={() => setTouched(true)}
        error={showError ? (value ? "That does not look like an email." : "This field is required.") : undefined}
        hint="Used for receipts only."
      />
    </div>
  );
}
