import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";
import { useFocusTrap, useScrollLock } from "../../internal/focus";
import { Button } from "../Button/Button";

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

const fade = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const dialogIn = stylex.keyframes({
  from: { opacity: 0, transform: "translateY(4px)" },
  to: { opacity: 1, transform: "translateY(0)" },
});

const styles = stylex.create({
  root: {
    position: "fixed",
    inset: 0,
    zIndex: 101,
    display: "grid",
    placeItems: "center",
    padding: tokens.space4,
    overflowY: "auto",
  },
  backdrop: {
    position: "fixed",
    inset: 0,
    backgroundColor: "color-mix(in srgb, var(--fr-ink) 55%, transparent)",
    animationName: fade,
    animationDuration: tokens.durationBase,
    animationTimingFunction: tokens.ease,
  },
  dialog: {
    position: "relative",
    width: "100%",
    maxHeight: "calc(100vh - var(--fr-space-7))",
    display: "flex",
    flexDirection: "column",
    backgroundColor: tokens.surface,
    borderStyle: "solid",
    borderWidth: tokens.ruleWidth,
    borderColor: tokens.rule,
    borderRadius: tokens.radius,
    boxShadow: tokens.shadowHard,
    animationName: dialogIn,
    animationDuration: tokens.durationBase,
    animationTimingFunction: tokens.ease,
    "@media (prefers-reduced-motion: reduce)": {
      animationName: "none",
    },
  },
  sizeSm: { maxWidth: "24rem" },
  sizeMd: { maxWidth: "34rem" },
  sizeLg: { maxWidth: "52rem" },
  header: {
    display: "flex",
    alignItems: "flex-start",
    gap: tokens.space4,
    padding: tokens.space4,
    borderBottomWidth: tokens.ruleWidth,
    borderBottomStyle: "solid",
    borderBottomColor: tokens.rule,
  },
  heading: {
    flex: "1 1 auto",
    minWidth: 0,
  },
  title: {
    fontSize: tokens.textH3,
    fontWeight: tokens.weightSemibold,
    lineHeight: 1.2,
  },
  description: {
    marginTop: tokens.space1,
    fontSize: tokens.textSmall,
    color: tokens.inkMuted,
    lineHeight: 1.45,
  },
  close: {
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    width: "1.75rem",
    height: "1.75rem",
    padding: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderWidth: tokens.ruleWidth,
    borderColor: "transparent",
    borderRadius: tokens.radius,
    color: tokens.inkMuted,
    cursor: "pointer",
    ":hover": {
      backgroundColor: tokens.sunken,
      color: tokens.ink,
      borderColor: tokens.ruleSoft,
    },
  },
  body: {
    padding: tokens.space4,
    overflowY: "auto",
    flex: "1 1 auto",
    fontSize: tokens.textBody,
    color: tokens.inkMuted,
  },
  footer: {
    display: "flex",
    justifyContent: "flex-end",
    gap: tokens.space2,
    paddingBlock: tokens.space3,
    paddingInline: tokens.space4,
    borderTopWidth: tokens.ruleWidth,
    borderTopStyle: "solid",
    borderTopColor: tokens.ruleSoft,
    backgroundColor: tokens.sunken,
  },
});

const SIZE = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
} satisfies Record<DialogSize, stylex.StyleXStyles>;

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
    <div {...stylex.props(styles.root)}>
      <div
        {...stylex.props(styles.backdrop)}
        onClick={dismissible ? onClose : undefined}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        {...sx(className, styles.dialog, SIZE[size])}
        onKeyDown={onKeyDown}
      >
        <header {...stylex.props(styles.header)}>
          <div {...stylex.props(styles.heading)}>
            <h2 {...stylex.props(styles.title)} id={titleId}>
              {title}
            </h2>
            {description ? (
              <p {...stylex.props(styles.description)} id={descriptionId}>
                {description}
              </p>
            ) : null}
          </div>
          {showCloseButton ? (
            <button
              type="button"
              {...stylex.props(styles.close)}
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

        <div {...stylex.props(styles.body)} data-focus-scope>
          {children}
        </div>

        {footer ? (
          <footer {...stylex.props(styles.footer)}>{footer}</footer>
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
