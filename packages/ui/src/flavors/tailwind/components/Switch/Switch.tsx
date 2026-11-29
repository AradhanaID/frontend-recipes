import { forwardRef } from "react";
import { cx } from "../../internal/cx";
import { FIELD } from "../../internal/Field";
import "./switch.css";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  hint?: string;
  labelPosition?: "start" | "end";
}

// A checkbox with role="switch", so forms and announcements come from the
// platform. The thumb is a ::after, the one thing here needing a stylesheet.
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  props,
  ref,
) {
  const { label, hint, labelPosition = "end", className, id, ...rest } = props;

  return (
    <div className={cx("flex flex-col gap-1", className)}>
      <div className="flex items-center gap-2">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          role="switch"
          className={cx(
            "fr-switch flex-none cursor-pointer appearance-none",
            "relative m-0 h-5 w-9 rounded-none border border-rule bg-sunken",
            "transition-colors duration-(--fr-duration-base) ease-fr",
            "checked:border-accent checked:bg-accent-soft",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
            "disabled:cursor-not-allowed disabled:border-disabled-ink disabled:bg-disabled",
            "order-1",
          )}
          aria-describedby={hint && id ? `${id}-hint` : undefined}
          {...rest}
        />
        {label ? (
          <label
            className={cx(
              "text-body leading-normal text-ink select-none",
              labelPosition === "start" ? "order-0" : "order-2",
              rest.disabled
                ? "cursor-not-allowed text-disabled-ink"
                : "cursor-pointer",
            )}
            htmlFor={id}
          >
            {label}
          </label>
        ) : null}
      </div>
      {hint ? (
        <p className={FIELD.hint} id={id ? `${id}-hint` : undefined}>
          {hint}
        </p>
      ) : null}
    </div>
  );
});
