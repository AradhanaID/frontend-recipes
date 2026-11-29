import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { cx } from "../../internal/cx";
import { useFocusTrap, useScrollLock } from "../../internal/focus";
import { Button } from "../Button/Button";
import "./dialog.css";

export type DialogSize = "sm" | "md" | "lg";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Announced under the title and connected via aria-describedby. */
  description?: string;
  size?: DialogSize;
  /** Prevents Escape and backdrop dismissal — use for destructive confirms. */
  dismissible?: boolean;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  /** Renders the close affordance in the header. Defaults to true. */
  showCloseButton?: boolean;
  className?: string;
}

const SIZE = {
  sm: "max-w-sm",
  md: "max-w-[34rem]",
  lg: "max-w-[52rem]",
} satisfies Record<DialogSize, string>;

// Rendered only while open, so children unmount on close. dialog.css carries
// what utilities cannot: the scrim colour and the two keyframe animations.
export function Dialog({
  open,
  onClose,
  title,
  description,
  size = "md",
  dismissible = true,
  footer,
  children,
  showCloseButton = true,
  className,
}: DialogProps): React.JSX.Element | null {
  const panelRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;

  useScrollLock(open);
  const { onKeyDown } = useFocusTrap(open, panelRef);

  useEffect(() => {
    if (!open || !dismissible) return;

    const onDocumentKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };

    document.addEventListener("keydown", onDocumentKeyDown);
    return () => document.removeEventListener("keydown", onDocumentKeyDown);
  }, [open, dismissible, onClose]);

  if (!open) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[101] grid place-items-center overflow-y-auto p-4">
      <div
        className="fr-dialog-backdrop"
        onClick={dismissible ? onClose : undefined}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={cx(
          "fr-dialog relative flex w-full flex-col",
          "max-h-[calc(100vh-var(--fr-space-7))]",
          "rounded-none border border-rule bg-surface shadow-hard",
          SIZE[size],
          className,
        )}
        onKeyDown={onKeyDown}
      >
        <header className="flex items-start gap-4 border-b border-rule p-4">
          <div className="min-w-0 flex-auto">
            <h2
              className="text-h3 font-semibold leading-[1.2] text-ink"
              id={titleId}
            >
              {title}
            </h2>
            {description ? (
              <p
                className="mt-1 text-small leading-[1.45] text-muted"
                id={descriptionId}
              >
                {description}
              </p>
            ) : null}
          </div>
          {showCloseButton ? (
            <button
              type="button"
              className={cx(
                "grid size-7 flex-none place-items-center rounded-none p-0",
                "border border-transparent bg-transparent text-muted cursor-pointer",
                "hover:border-rule-soft hover:bg-sunken hover:text-ink",
              )}
              onClick={onClose}
              aria-label="Close dialog"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path
                  d="M3 3l10 10M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
              </svg>
            </button>
          ) : null}
        </header>

        <div
          className="flex-auto overflow-y-auto p-4 text-body text-muted"
          data-focus-scope
        >
          {children}
        </div>

        {footer ? (
          <footer className="flex justify-end gap-2 border-t border-rule-soft bg-sunken px-4 py-3">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}

export interface ConfirmDialogProps
  extends Omit<DialogProps, "footer" | "children"> {
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  /** Renders the confirm action as destructive. */
  destructive?: boolean;
  children?: React.ReactNode;
}

/**
 * The two-action confirmation case, which is most dialogs in practice.
 */
export function ConfirmDialog({
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  destructive = false,
  ...props
}: ConfirmDialogProps): React.JSX.Element | null {
  return (
    <Dialog
      {...props}
      footer={
        <>
          <Button variant="ghost" onClick={props.onClose}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "danger" : "primary"}
            onClick={() => {
              onConfirm();
              props.onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    />
  );
}
