"use client";

import { useState } from "react";
import { Checkbox } from "@frontend-recipes/ui";

export function CheckboxBasic(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-3)" }}>
      <Checkbox id="cb-1" label="Send me product updates" />
      <Checkbox
        id="cb-2"
        label="Include usage analytics"
        hint="Anonymous, and never shared."
      />
    </div>
  );
}

export function CheckboxStates(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-3)" }}>
      <Checkbox id="cb-3" label="Unchecked" />
      <Checkbox id="cb-4" label="Checked" defaultChecked />
      <Checkbox id="cb-5" label="Disabled" disabled />
      <Checkbox id="cb-6" label="Disabled and checked" disabled defaultChecked />
      <Checkbox
        id="cb-7"
        label="With an error"
        error="You must accept before continuing."
      />
    </div>
  );
}

/** A parent checkbox that shows an indeterminate state for partial selection. */
export function CheckboxIndeterminate(): React.JSX.Element {
  const children = ["Buttons", "Inputs", "Tables"];
  const [selected, setSelected] = useState<string[]>(["Buttons"]);

  const allChecked = selected.length === children.length;
  const someChecked = selected.length > 0 && !allChecked;

  return (
    <div style={{ display: "grid", gap: "var(--fr-space-2)", maxWidth: "20rem" }}>
      <Checkbox
        id="cb-parent"
        label="All recipes"
        checked={allChecked}
        ref={(node) => {
          if (node) node.indeterminate = someChecked;
        }}
        onChange={(event) =>
          setSelected(event.target.checked ? [...children] : [])
        }
      />
      <div
        style={{
          display: "grid",
          gap: "var(--fr-space-2)",
          paddingLeft: "var(--fr-space-5)",
          borderLeft: "1px solid var(--fr-rule-soft)",
        }}
      >
        {children.map((child) => (
          <Checkbox
            key={child}
            id={`cb-${child}`}
            label={child}
            checked={selected.includes(child)}
            onChange={(event) =>
              setSelected((current) =>
                event.target.checked
                  ? [...current, child]
                  : current.filter((item) => item !== child),
              )
            }
          />
        ))}
      </div>
    </div>
  );
}
