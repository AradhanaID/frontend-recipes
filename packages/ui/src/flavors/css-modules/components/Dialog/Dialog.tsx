import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { cx } from "../../internal/cx";
import { useFocusTrap, useScrollLock } from "../../internal/focus";
import { Button } from "../Button/Button";
import styles from "./dialog.module.css";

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

const SIZE_CLASS = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
} satisfies Record<DialogSize, string | undefined>;

// Rendered only while open, so children unmount on close.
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
    <div className={styles.root}>
      <div
        className={styles.backdrop}
        onClick={dismissible ? onClose : undefined}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={cx(styles.dialog, SIZE_CLASS[size], className)}
        onKeyDown={onKeyDown}
      >
        <header className={styles.header}>
          <div className={styles.heading}>
            <h2 className={styles.title} id={titleId}>
              {title}
            </h2>
            {description ? (
              <p className={styles.description} id={descriptionId}>
                {description}
              </p>
            ) : null}
          </div>
          {showCloseButton ? (
            <button
              type="button"
              className={styles.close}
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

        <div className={styles.body} data-focus-scope>{children}</div>

        {footer ? <footer className={styles.footer}>{footer}</footer> : null}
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
