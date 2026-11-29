"use client";

import { useState } from "react";
import { Input } from "@frontend-recipes/ui";
import { Radio, RadioGroup } from "@frontend-recipes/ui";
import { Button } from "@frontend-recipes/ui";
import { Dialog } from "@frontend-recipes/ui";

// The page prints this exact code, imports rewritten to the reader's paths, so
// the sample cannot advertise behaviour the component lacks.
export function QuickStartDemo(): React.JSX.Element {
  const [workspace, setWorkspace] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [plan, setPlan] = useState("team");
  const [open, setOpen] = useState(false);

  const save = () => {
    if (workspace.trim().length < 3) {
      setError("Use at least three characters.");
      return;
    }
    setError(undefined);
    setOpen(true);
  };

  return (
    <div style={{ display: "grid", gap: "var(--fr-space-4)", width: "100%" }}>
      <Input
        label="Workspace name"
        placeholder="Acme design"
        value={workspace}
        onChange={(event) => setWorkspace(event.target.value)}
        error={error}
        required
      />
      <RadioGroup label="Plan" value={plan} onValueChange={setPlan}>
        <Radio value="free" label="Free" />
        <Radio value="team" label="Team" />
      </RadioGroup>
      <Button variant="primary" onClick={save}>
        Save changes
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Apply these settings?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Apply
            </Button>
          </>
        }
      >
        Everyone in this workspace will be affected immediately.
      </Dialog>
    </div>
  );
}
