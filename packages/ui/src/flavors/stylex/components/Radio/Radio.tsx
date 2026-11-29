import { createContext, forwardRef, useContext, useId, useMemo } from "react";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";
import { fieldStyles, nativeCheckStyles } from "../../internal/Field";
import {
  useControllableState,
  type ControllableState,
} from "../../internal/useControllableState";

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  setValue: (next: string) => void;
  disabled: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

const styles = stylex.create({
  group: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.space2,
    margin: 0,
    padding: 0,
    borderWidth: 0,
    minWidth: 0,
  },
  legend: {
    padding: 0,
    marginBottom: tokens.space1,
  },
  items: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.space2,
    padding: 0,
    marginTop: tokens.space1,
  },
  itemsHorizontal: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: tokens.space5,
  },
  radio: {
    display: "flex",
    alignItems: "flex-start",
    gap: tokens.space2,
    cursor: "pointer",
    ":has(input:disabled)": { cursor: "not-allowed" },
  },
  input: {
    marginTop: "0.1875rem",
    ":checked": { borderColor: tokens.ink },
    ":checked::after": {
      content: '""',
      width: "0.5rem",
      height: "0.5rem",
      backgroundColor: tokens.ink,
    },
    ":focus-visible": {
      outlineWidth: tokens.focusWidth,
      outlineStyle: "solid",
      outlineColor: tokens.accent,
      outlineOffset: tokens.focusOffset,
    },
    ":hover:not(:disabled):not(:checked)": { borderColor: tokens.accent },
  },
  body: {
    display: "flex",
    flexDirection: "column",
    gap: "0.125rem",
  },
  bodyDisabled: { color: tokens.disabledInk },
  label: {
    fontSize: tokens.textBody,
    lineHeight: 1.5,
    color: tokens.ink,
  },
});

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
        {...sx(className, styles.group)}
        disabled={disabled}
        aria-invalid={error !== undefined ? true : undefined}
        {...rest}
      >
        {label ? (
          <legend {...stylex.props(fieldStyles.label, styles.legend)}>
            {label}
          </legend>
        ) : null}
        {hint ? <p {...stylex.props(fieldStyles.hint)}>{hint}</p> : null}
        <div
          {...stylex.props(
            styles.items,
            direction === "horizontal" && styles.itemsHorizontal,
          )}
        >
          {children}
        </div>
        {error ? (
          <p {...stylex.props(fieldStyles.error)} role="alert">
            <span aria-hidden="true" {...stylex.props(fieldStyles.errorBullet)} />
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
    <label {...sx(className, styles.radio)}>
      <input
        ref={ref}
        type="radio"
        value={value}
        {...sx(undefined, nativeCheckStyles.nativeCheck, styles.input)}
        disabled={isDisabled}
        {...inputProps}
        {...rest}
      />
      <span {...stylex.props(styles.body, isDisabled && styles.bodyDisabled)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        {hint ? <span {...stylex.props(fieldStyles.hint)}>{hint}</span> : null}
      </span>
    </label>
  );
});
