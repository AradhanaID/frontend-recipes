"use client";

import { useState } from "react";
import { Dialog, Button, Input } from "@frontend-recipes/ui";
import { ConfirmDialog } from "@frontend-recipes/ui";

export function DialogBasic(): React.JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Rename workspace"
        description="This changes the name for everyone."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Save
            </Button>
          </>
        }
      >
        <Input label="Workspace name" defaultValue="Acme design" />
      </Dialog>
    </>
  );
}

export function DialogSizes(): React.JSX.Element {
  const [size, setSize] = useState<"sm" | "md" | "lg" | null>(null);

  return (
    <>
      <div style={{ display: "flex", gap: "var(--fr-space-2)", flexWrap: "wrap" }}>
        <Button size="sm" onClick={() => setSize("sm")}>
          Small
        </Button>
        <Button size="sm" onClick={() => setSize("md")}>
          Medium
        </Button>
        <Button size="sm" onClick={() => setSize("lg")}>
          Large
        </Button>
      </div>
      <Dialog
        open={size !== null}
        onClose={() => setSize(null)}
        size={size ?? "md"}
        title={`${size ?? "md"} dialog`}
        description="The panel is max-width constrained and scrolls internally."
      >
        <p className="fr-field__hint">
          Long content stays inside the panel. The page behind it does not
          scroll, because the dialog locks body scroll while it is open.
        </p>
      </Dialog>
    </>
  );
}

export function DialogConfirm(): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Delete recipe
      </Button>
      {deleted ? (
        <span className="fr-field__hint" style={{ marginLeft: "var(--fr-space-2)" }}>
          Deleted.
        </span>
      ) : null}
      <ConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Delete this recipe?"
        description="This cannot be undone."
        confirmLabel="Delete"
        destructive
        onConfirm={() => setDeleted(true)}
      >
        <p className="fr-field__hint">
          The recipe and its revision history will be permanently removed.
        </p>
      </ConfirmDialog>
    </>
  );
}

export function DialogNonDismissible(): React.JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Start migration</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Migration in progress"
        description="Escape and the backdrop are disabled while this runs."
        dismissible={false}
        showCloseButton={false}
        size="sm"
        footer={
          <Button variant="primary" onClick={() => setOpen(false)}>
            Done
          </Button>
        }
      >
        <p className="fr-field__hint">
          The only way out is the button below. Try pressing Escape.
        </p>
      </Dialog>
    </>
  );
}
