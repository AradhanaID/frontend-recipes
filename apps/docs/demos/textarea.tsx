"use client";

import { Textarea } from "@frontend-recipes/ui";

export function TextareaBasic(): React.JSX.Element {
  return (
    <div style={{ maxWidth: "26rem" }}>
      <Textarea
        label="Description"
        placeholder="What does this recipe do?"
        hint="Plain text. Markdown is not rendered."
      />
    </div>
  );
}

export function TextareaWithCount(): React.JSX.Element {
  return (
    <div style={{ maxWidth: "26rem" }}>
      <Textarea
        label="Release notes"
        placeholder="Summarise what changed…"
        maxLength={280}
        showCount
        hint="Visible to everyone in the workspace."
      />
    </div>
  );
}

export function TextareaStates(): React.JSX.Element {
  return (
    <div style={{ display: "grid", gap: "var(--fr-space-4)", maxWidth: "26rem" }}>
      <Textarea
        label="With an error"
        defaultValue="This release notes field cannot be empty."
        error="Release notes are required before publishing."
      />
      <Textarea label="Disabled" disabled defaultValue="Archived release." />
    </div>
  );
}
