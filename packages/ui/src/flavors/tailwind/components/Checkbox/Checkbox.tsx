import { forwardRef, useId } from "react";
import { cx } from "../../internal/cx";
import { FIELD } from "../../internal/Field";
import "./checkbox.css";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  hint?: string;
  error?: string;
  /** Stack the label below the box instead of beside it. */
  inline?: boolean;
}

// A real checkbox with `appearance: none`, so checked state and keyboard
// behaviour stay native. The tick is the one class in checkbox.css.
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(props, ref) {
    const { label, hint, error, inline = true, className, id, ...rest } = props;

    const generatedId = useId();
    const inputId = id ?? `fr-checkbox-${generatedId}`;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

    return (
      <div className={cx("flex flex-col gap-1", className)}>
        <div
          className={cx(
            "flex min-h-6 gap-2",
            inline ? "items-start" : "flex-col",
          )}
        >
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            className={cx(
              "fr-checkbox",
              "mt-[0.1875rem] grid size-4 flex-none cursor-pointer appearance-none place-content-center rounded-none",
              "border border-rule bg-surface",
              "transition-colors duration-(--fr-duration-fast) ease-fr",
              "hover:not-disabled:border-accent",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              "checked:border-ink checked:bg-ink",
              "indeterminate:border-ink indeterminate:bg-ink",
              "aria-invalid:border-danger",
              "disabled:cursor-not-allowed disabled:border-disabled-ink disabled:bg-disabled",
            )}
            aria-describedby={describedBy}
            aria-invalid={error !== undefined ? true : undefined}
            {...rest}
          />
          {label ? (
            <label
              className={cx(
                "text-body leading-normal text-ink select-none",
                rest.disabled
                  ? "cursor-not-allowed text-disabled-ink"
                  : "cursor-pointer",
              )}
              htmlFor={inputId}
            >
              {label}
            </label>
          ) : null}
        </div>
        {hint ? (
          <p className={cx(FIELD.hint, "pl-6")} id={hintId}>
            {hint}
          </p>
        ) : null}
        {error ? (
          <p className={FIELD.error} id={errorId} role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);
