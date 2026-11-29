import { forwardRef, useId } from "react";
import { cx } from "../../internal/cx";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  hint?: string;
  error?: string;
  /** Stack the label below the box instead of beside it. */
  inline?: boolean;
}

// A real checkbox with `appearance: none`, so checked state and keyboard
// behaviour stay native while the box reads as a hard square.
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(props, ref) {
    const { label, hint, error, inline = true, className, id, ...rest } = props;

    const generatedId = useId();
    const inputId = id ?? `fr-checkbox-${generatedId}`;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

    return (
      <div className={cx("fr-check", !inline && "fr-check--stacked", className)}>
        <div className="fr-check__row">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            className="fr-native-check fr-check__input"
            aria-describedby={describedBy}
            aria-invalid={error !== undefined ? true : undefined}
            {...rest}
          />
          {label ? (
            <label className="fr-check__label" htmlFor={inputId}>
              {label}
            </label>
          ) : null}
        </div>
        {hint ? (
          <p className="fr-field__hint fr-check__hint" id={hintId}>
            {hint}
          </p>
        ) : null}
        {error ? (
          <p className="fr-field__error" id={errorId} role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);
