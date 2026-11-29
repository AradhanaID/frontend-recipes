import { forwardRef, useId } from "react";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";
import { fieldStyles, nativeCheckStyles } from "../../internal/Field";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  hint?: string;
  error?: string;
  /** Stack the label below the box instead of beside it. */
  inline?: boolean;
}

/* StyleX can generate pseudo-elements from a style object, so the tick and the
   indeterminate bar need no stylesheet in this flavor. */
const styles = stylex.create({
  check: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.space1,
  },
  row: {
    display: "flex",
    alignItems: "flex-start",
    gap: tokens.space2,
    minHeight: "1.5rem",
  },
  stacked: {
    flexDirection: "column",
    gap: tokens.space2,
  },
  label: {
    fontSize: tokens.textBody,
    lineHeight: 1.5,
    color: tokens.ink,
    cursor: "pointer",
    userSelect: "none",
  },
  labelDisabled: {
    color: tokens.disabledInk,
    cursor: "not-allowed",
  },
  input: {
    marginTop: "0.1875rem",
    ":hover:not(:disabled)": { borderColor: tokens.accent },
    ":focus-visible": {
      outlineWidth: tokens.focusWidth,
      outlineStyle: "solid",
      outlineColor: tokens.accent,
      outlineOffset: tokens.focusOffset,
    },
    ":checked": {
      backgroundColor: tokens.ink,
      borderColor: tokens.ink,
    },
    ":checked::after": {
      content: '""',
      width: "0.5rem",
      height: "0.25rem",
      borderLeftWidth: 2,
      borderLeftStyle: "solid",
      borderLeftColor: tokens.paper,
      borderBottomWidth: 2,
      borderBottomStyle: "solid",
      borderBottomColor: tokens.paper,
      transform: "translateY(-1px) rotate(-45deg)",
    },
    ":indeterminate": {
      backgroundColor: tokens.ink,
      borderColor: tokens.ink,
    },
    ":indeterminate::after": {
      content: '""',
      width: "0.5rem",
      height: "2px",
      backgroundColor: tokens.paper,
    },
    "[aria-invalid='true']": { borderColor: tokens.danger },
  },
  hint: {
    paddingLeft: "calc(1rem + var(--fr-space-2))",
  },
});

// A real checkbox with `appearance: none`, so the box looks like a hard square
// while checked state, form submission, and keyboard behaviour stay native.
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(props, ref) {
    const { label, hint, error, inline = true, className, id, ...rest } = props;

    const generatedId = useId();
    const inputId = id ?? `fr-checkbox-${generatedId}`;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
    const disabled = Boolean(rest.disabled);

    return (
      <div {...sx(className, styles.check)}>
        <div {...stylex.props(styles.row, !inline && styles.stacked)}>
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            {...sx(
              undefined,
              nativeCheckStyles.nativeCheck,
              styles.input,
            )}
            aria-describedby={describedBy}
            aria-invalid={error !== undefined ? true : undefined}
            {...rest}
          />
          {label ? (
            <label
              {...stylex.props(styles.label, disabled && styles.labelDisabled)}
              htmlFor={inputId}
            >
              {label}
            </label>
          ) : null}
        </div>
        {hint ? (
          <p {...stylex.props(fieldStyles.hint, styles.hint)} id={hintId}>
            {hint}
          </p>
        ) : null}
        {error ? (
          <p {...stylex.props(fieldStyles.error)} id={errorId} role="alert">
            <span
              aria-hidden="true"
              {...stylex.props(fieldStyles.errorBullet)}
            />
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);
