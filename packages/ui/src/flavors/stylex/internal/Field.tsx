import { createContext, useContext, useId, useMemo } from "react";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../styles/tokens.stylex";
import { sx } from "./sx";

interface FieldContextValue {
  controlId: string;
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

// Controls read their ids from the enclosing <Field> instead of rebuilding the
// label/hint/error wiring; null when used standalone.
export function useFieldContext(): FieldContextValue | null {
  return useContext(FieldContext);
}

const styles = stylex.create({
  field: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.space2,
    minWidth: 0,
  },
  label: {
    fontSize: tokens.textSmall,
    fontWeight: tokens.weightSemibold,
    color: tokens.ink,
    display: "flex",
    alignItems: "baseline",
    gap: tokens.space2,
  },
  visuallyHidden: {
    position: "absolute",
    width: "1px",
    height: "1px",
    padding: 0,
    margin: "-1px",
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
    borderWidth: 0,
  },
  required: {
    color: tokens.danger,
    fontWeight: tokens.weightBold,
    lineHeight: 1,
  },
  optional: {
    fontSize: tokens.textMicro,
    fontWeight: tokens.weightRegular,
    letterSpacing: tokens.trackingMicro,
    textTransform: "uppercase",
    color: tokens.inkSubtle,
  },
  hint: {
    fontSize: tokens.textSmall,
    color: tokens.inkMuted,
    lineHeight: 1.4,
  },
  error: {
    fontSize: tokens.textSmall,
    color: tokens.danger,
    fontWeight: tokens.weightMedium,
    lineHeight: 1.4,
    display: "flex",
    alignItems: "baseline",
    gap: tokens.space1,
    // The square bullet replaces the plain-CSS flavor's ::before, which StyleX
    // cannot generate content for.
    listStyle: "none",
  },
  errorBullet: {
    flexShrink: 0,
    width: "0.375rem",
    height: "0.375rem",
    backgroundColor: tokens.danger,
    transform: "translateY(-1px)",
  },
});

/** The field classes a control outside this file needs. */
export const fieldStyles = styles;

/* The control box shared by Input, Select, and Textarea. */
const control = stylex.create({
  control: {
    width: "100%",
    minHeight: tokens.controlMd,
    paddingBlock: tokens.space2,
    paddingInline: tokens.space3,
    backgroundColor: tokens.surface,
    color: tokens.ink,
    borderStyle: "solid",
    borderWidth: tokens.ruleWidth,
    borderColor: tokens.ruleSoft,
    borderRadius: tokens.radius,
    fontSize: tokens.textBody,
    lineHeight: 1.4,
    outlineOffset: 0,
    transitionProperty: "border-color, background-color",
    transitionDuration: tokens.durationFast,
    transitionTimingFunction: tokens.ease,
    "::placeholder": { color: tokens.inkSubtle },
    ":hover:not(:disabled):not([aria-invalid='true'])": {
      borderColor: tokens.ruleStrong,
    },
    ":focus-visible": {
      borderColor: tokens.accent,
      outlineWidth: tokens.focusWidth,
      outlineStyle: "solid",
      outlineColor: tokens.accent,
      outlineOffset: tokens.focusOffset,
    },
    "[aria-invalid='true']": { borderColor: tokens.danger },
    "[aria-invalid='true']:focus-visible": { outlineColor: tokens.danger },
    ":disabled": {
      backgroundColor: tokens.disabledSurface,
      color: tokens.disabledInk,
      cursor: "not-allowed",
      borderColor: tokens.disabledSurface,
    },
  },
});

export const controlStyles = control;

/* The native checkbox and radio square, shared by Checkbox and Radio. */
const nativeCheck = stylex.create({
  nativeCheck: {
    appearance: "none",
    margin: 0,
    flexShrink: 0,
    width: "1rem",
    height: "1rem",
    backgroundColor: tokens.surface,
    borderStyle: "solid",
    borderWidth: tokens.ruleWidth,
    borderColor: tokens.ruleStrong,
    borderRadius: tokens.radius,
    display: "grid",
    placeContent: "center",
    cursor: "pointer",
    transitionProperty: "background-color, border-color",
    transitionDuration: tokens.durationFast,
    transitionTimingFunction: tokens.ease,
    ":disabled": {
      borderColor: tokens.disabledInk,
      backgroundColor: tokens.disabledSurface,
      cursor: "not-allowed",
    },
  },
});

export const nativeCheckStyles = nativeCheck;

export interface FieldProps {
  /** Visible label. Always rendered — a control without a name is a bug. */
  label: string;
  /** Supplemental guidance, announced via aria-describedby. */
  hint?: string;
  /** When present the control becomes invalid and this text is announced. */
  error?: string;
  /** Marks the control as required and shows a marker next to the label. */
  required?: boolean;
  disabled?: boolean;
  /** Renders the optional badge. Ignored when `required` is set. */
  optional?: boolean;
  /** Hides the label visually but keeps it for assistive technology. */
  hideLabel?: boolean;
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function Field({
  label,
  hint,
  error,
  required = false,
  disabled = false,
  optional = false,
  hideLabel = false,
  id,
  className,
  children,
}: FieldProps): React.JSX.Element {
  const generatedId = useId();
  const controlId = id ?? `fr-field-${generatedId}`;
  const hintId = `${controlId}-hint`;
  const errorId = `${controlId}-error`;

  const describedBy = useMemo(() => {
    const ids: string[] = [];
    if (hint) ids.push(hintId);
    if (error) ids.push(errorId);
    return ids.length > 0 ? ids.join(" ") : undefined;
  }, [hint, error, hintId, errorId]);

  const contextValue = useMemo<FieldContextValue>(
    () => ({
      controlId,
      describedBy,
      invalid: Boolean(error),
      required,
      disabled,
    }),
    [controlId, describedBy, error, required, disabled],
  );

  return (
    <FieldContext.Provider value={contextValue}>
      <div {...sx(className, styles.field)}>
        <label
          {...stylex.props(styles.label, hideLabel && styles.visuallyHidden)}
          htmlFor={controlId}
        >
          {label}
          {required ? (
            <span aria-hidden="true" {...stylex.props(styles.required)}>
              *
            </span>
          ) : optional ? (
            <span {...stylex.props(styles.optional)}>Optional</span>
          ) : null}
        </label>

        {children}

        {hint && !error ? (
          <p {...stylex.props(styles.hint)} id={hintId}>
            {hint}
          </p>
        ) : null}
        {error ? (
          <p {...stylex.props(styles.error)} id={errorId} role="alert">
            <span aria-hidden="true" {...stylex.props(styles.errorBullet)} />
            {error}
          </p>
        ) : null}
      </div>
    </FieldContext.Provider>
  );
}
