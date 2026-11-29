import { forwardRef, useId } from "react";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";
import {
  Field,
  controlStyles,
  useFieldContext,
} from "../../internal/Field";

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

const styles = stylex.create({
  wrap: { position: "relative", display: "block" },
  select: {
    display: "block",
    appearance: "none",
    paddingRight: "2.25rem",
    cursor: "pointer",
    ":disabled": { cursor: "not-allowed" },
  },
  sizeSm: {
    minHeight: tokens.controlSm,
    paddingBlock: tokens.space1,
    fontSize: tokens.textSmall,
  },
  sizeLg: {
    minHeight: tokens.controlLg,
    paddingBlock: tokens.space3,
    fontSize: "1rem",
  },
  chevron: {
    position: "absolute",
    top: "50%",
    right: tokens.space3,
    transform: "translateY(-50%)",
    display: "grid",
    placeItems: "center",
    width: "1rem",
    height: "1rem",
    color: tokens.ink,
    pointerEvents: "none",
  },
});

const SIZE = {
  sm: styles.sizeSm,
  md: null,
  lg: styles.sizeLg,
} satisfies Record<"sm" | "md" | "lg", stylex.StyleXStyles | null>;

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
      <span {...stylex.props(styles.wrap)}>
        <select
          ref={ref}
          id={controlId}
          {...sx(
            className,
            controlStyles.control,
            styles.select,
            SIZE[size],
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
        <span aria-hidden="true" {...stylex.props(styles.chevron)}>
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
            <path d="M4 6.5 8 10.5 12 6.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      </span>
    );
  },
);
