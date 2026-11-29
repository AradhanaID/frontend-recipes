import { cx } from "../../internal/cx";

export interface SwitchProps
  extends Omit<React.ComponentProps<"input">, "type" | "size"> {
  label?: string;
  hint?: string;
  labelPosition?: "start" | "end";
}

// A checkbox with role="switch": it participates in forms and is announced as a
// switch, while the track stays square rather than the usual capsule.
export function Switch({
  label,
  hint,
  labelPosition = "end",
  className,
  id,
  ref,
  ...rest
}: SwitchProps): React.JSX.Element {
  return (
    <div className={cx("fr-switch", className)}>
      <div className="fr-switch__row">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          role="switch"
          className="fr-switch__input"
          aria-describedby={hint && id ? `${id}-hint` : undefined}
          {...rest}
        />
        {label ? (
          <label
            className={cx(
              "fr-switch__label",
              labelPosition === "start" && "fr-switch__label--start",
            )}
            htmlFor={id}
          >
            {label}
          </label>
        ) : null}
      </div>
      {hint ? (
        <p className="fr-field__hint" id={id ? `${id}-hint` : undefined}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
