import { forwardRef } from "react";
import { cx } from "../../internal/cx";
import { fieldStyles } from "../../internal/Field";
import styles from "./switch.module.css";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  hint?: string;
  labelPosition?: "start" | "end";
}

// A checkbox with role="switch": it participates in forms and is announced as a
// switch, while the track stays square rather than the usual capsule.
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  props,
  ref,
) {
  const { label, hint, labelPosition = "end", className, id, ...rest } = props;

  return (
    <div className={cx(styles.switch, className)}>
      <div className={styles.row}>
        <input
          ref={ref}
          id={id}
          type="checkbox"
          role="switch"
          className={styles.input}
          aria-describedby={hint && id ? `${id}-hint` : undefined}
          {...rest}
        />
        {label ? (
          <label
            className={cx(
              styles.label,
              labelPosition === "start" && styles.labelStart,
            )}
            htmlFor={id}
          >
            {label}
          </label>
        ) : null}
      </div>
      {hint ? (
        <p className={fieldStyles.hint} id={id ? `${id}-hint` : undefined}>
          {hint}
        </p>
      ) : null}
    </div>
  );
});
