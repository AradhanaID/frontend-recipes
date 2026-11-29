import { forwardRef, useId } from "react";
import { cx } from "../../internal/cx";
import { Field, useFieldContext } from "../../internal/Field";
import controlStyles from "../../internal/control.module.css";
import styles from "./select.module.css";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  size?: "sm" | "md" | "lg";
  options?: SelectOption[];
  /** Renders the optional badge. Ignored when `required` is set. */
  optional?: boolean;
  /** A disabled, empty first option. Pass a label to prompt for a choice. */
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(props, ref) {
    const {
      label,
      hint,
      error,
      size = "md",
      options,
      placeholder,
      optional,
      className,
      id,
      children,
      ...rest
    } = props;

    const control = (
      <SelectControl
        ref={ref}
        id={id}
        className={className}
        size={size}
        options={options}
        placeholder={placeholder}
        error={error}
        {...rest}
      >
        {children}
      </SelectControl>
    );

    if (label === undefined) return control;

    return (
      <Field
        label={label}
        hint={hint}
        error={error}
        id={id}
        optional={optional}
        disabled={rest.disabled}
      >
        {control}
      </Field>
    );
  },
);

interface SelectControlProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  size: "sm" | "md" | "lg";
  options?: SelectOption[];
  placeholder?: string;
  error?: string;
}

const SIZE_CLASS = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
} satisfies Record<"sm" | "md" | "lg", string | undefined>;

const SelectControl = forwardRef<HTMLSelectElement, SelectControlProps>(
  function SelectControl(
    {
      size,
      options,
      placeholder,
      className,
      id,
      error,
      children,
      ...rest
    },
    ref,
  ) {
    const field = useFieldContext();
    const generatedId = useId();
    const controlId = id ?? field?.controlId ?? `fr-select-${generatedId}`;

    return (
      <span className={styles.wrap}>
        <select
          ref={ref}
          id={controlId}
          className={cx(
            controlStyles.control,
            styles.select,
            SIZE_CLASS[size],
            className,
          )}
          aria-describedby={field?.describedBy ?? rest["aria-describedby"]}
          aria-invalid={error !== undefined || field?.invalid ? true : undefined}
          aria-required={field?.required || rest["aria-required"] || undefined}
          {...rest}
        >
          {placeholder !== undefined ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options
            ? options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                >
                  {option.label}
                </option>
              ))
            : children}
        </select>
        <span aria-hidden="true" className={styles.chevron}>
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
            <path d="M4 6.5 8 10.5 12 6.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      </span>
    );
  },
);
