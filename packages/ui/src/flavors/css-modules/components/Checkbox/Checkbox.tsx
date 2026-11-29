import { forwardRef, useId } from "react";
import { cx } from "../../internal/cx";
import { fieldStyles } from "../../internal/Field";
import controlStyles from "../../internal/control.module.css";
import styles from "./checkbox.module.css";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  hint?: string;
  error?: string;
  /** Stack the label below the box instead of beside it. */
  inline?: boolean;
}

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

    return (
      <div className={cx(styles.check, !inline && styles.stacked, className)}>
        <div className={styles.row}>
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            className={cx(controlStyles.nativeCheck, styles.input)}
            aria-describedby={describedBy}
            aria-invalid={error !== undefined ? true : undefined}
            {...rest}
          />
          {label ? (
            <label className={styles.label} htmlFor={inputId}>
              {label}
            </label>
          ) : null}
        </div>
        {hint ? (
          <p className={cx(fieldStyles.hint, styles.hint)} id={hintId}>
            {hint}
          </p>
        ) : null}
        {error ? (
          <p className={fieldStyles.error} id={errorId} role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);
