import { createContext, forwardRef, useContext, useId, useMemo } from "react";
import { cx } from "../../internal/cx";
import { FIELD } from "../../internal/Field";
import {
  useControllableState,
  type ControllableState,
} from "../../internal/useControllableState";
import "./radio.css";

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
        className={cx("m-0 flex min-w-0 flex-col gap-2 border-0 p-0", className)}
        disabled={disabled}
        aria-invalid={error !== undefined ? true : undefined}
        {...rest}
      >
        {label ? (
          <legend className={cx(FIELD.label, "mb-1 p-0")}>{label}</legend>
        ) : null}
        {hint ? <p className={FIELD.hint}>{hint}</p> : null}
        <div
          className={cx(
            "mt-1 flex gap-2 p-0",
            direction === "horizontal"
              ? "flex-row flex-wrap gap-5"
              : "flex-col",
          )}
        >
          {children}
        </div>
        {error ? (
          <p className={FIELD.error} role="alert">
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
    <label
      className={cx(
        "flex items-start gap-2",
        isDisabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <input
        ref={ref}
        type="radio"
        value={value}
        className={cx(
          "fr-radio mt-[0.1875rem] grid size-4 flex-none appearance-none place-content-center rounded-none",
          "border border-rule bg-surface",
          "transition-colors duration-(--fr-duration-fast) ease-fr",
          "hover:not-disabled:not-checked:border-accent",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
          "checked:border-ink",
          "disabled:cursor-not-allowed disabled:border-disabled-ink disabled:bg-disabled",
        )}
        disabled={isDisabled}
        {...inputProps}
        {...rest}
      />
      <span className="flex flex-col gap-0.5">
        <span
          className={cx(
            "text-body leading-normal",
            isDisabled ? "text-disabled-ink" : "text-ink",
          )}
        >
          {label}
        </span>
        {hint ? <span className={FIELD.hint}>{hint}</span> : null}
      </span>
    </label>
  );
});
