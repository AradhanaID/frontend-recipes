import { createContext, forwardRef, useContext, useId, useMemo } from "react";
import { cx } from "../../internal/cx";
import { fieldStyles } from "../../internal/Field";
import controlStyles from "../../internal/control.module.css";
import {
  useControllableState,
  type ControllableState,
} from "../../internal/useControllableState";
import styles from "./radio.module.css";

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  setValue: (next: string) => void;
  disabled: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps
  extends Omit<
    React.FieldsetHTMLAttributes<HTMLFieldSetElement>,
    "onChange" | "defaultValue"
  > {
  /** Shared name for the group; generated if omitted. */
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  /** Lays the options out horizontally instead of stacked. */
  direction?: "vertical" | "horizontal";
}

// Native radios under one shared name already provide arrow-key navigation, so
// the group owns only state and the fieldset semantics.
export function RadioGroup({
  name,
  value,
  defaultValue = "",
  onValueChange,
  label,
  hint,
  error,
  disabled = false,
  direction = "vertical",
  className,
  children,
  ...rest
}: RadioGroupProps): React.JSX.Element {
  const state: ControllableState<string> = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });

  const generatedName = useId();
  const resolvedName = name ?? `fr-radio-group-${generatedName}`;

  const contextValue = useMemo<RadioGroupContextValue>(
    () => ({
      name: resolvedName,
      value: state.value,
      setValue: state.setValue,
      disabled,
    }),
    [resolvedName, state.value, state.setValue, disabled],
  );

  return (
    <RadioGroupContext.Provider value={contextValue}>
      <fieldset
        className={cx(styles.group, className)}
        disabled={disabled}
        aria-invalid={error !== undefined ? true : undefined}
        {...rest}
      >
        {label ? <legend className={fieldStyles.label}>{label}</legend> : null}
        {hint ? <p className={fieldStyles.hint}>{hint}</p> : null}
        <div
          className={cx(
            styles.items,
            direction === "horizontal" && styles.itemsHorizontal,
          )}
        >
          {children}
        </div>
        {error ? (
          <p className={fieldStyles.error} role="alert">
            {error}
          </p>
        ) : null}
      </fieldset>
    </RadioGroupContext.Provider>
  );
}

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "value"> {
  label: string;
  /** Required when the radio is not inside a RadioGroup. */
  value: string;
  hint?: string;
}

// Inside a RadioGroup this inherits name, checked, and disabled from the group.
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  props,
  ref,
) {
  const { label, value, hint, className, name, checked, onChange, disabled, ...rest } =
    props;
  const group = useContext(RadioGroupContext);
  const isDisabled = disabled ?? group?.disabled ?? false;

  const inputProps: React.InputHTMLAttributes<HTMLInputElement> = group
    ? {
        name: group.name,
        checked: group.value === value,
        onChange: () => group.setValue(value),
      }
    : { name, checked, onChange };

  return (
    <label className={cx(styles.radio, className)}>
      <input
        ref={ref}
        type="radio"
        value={value}
        className={cx(controlStyles.nativeCheck, styles.input)}
        disabled={isDisabled}
        {...inputProps}
        {...rest}
      />
      <span className={styles.body}>
        <span className={styles.label}>{label}</span>
        {hint ? <span className={fieldStyles.hint}>{hint}</span> : null}
      </span>
    </label>
  );
});
