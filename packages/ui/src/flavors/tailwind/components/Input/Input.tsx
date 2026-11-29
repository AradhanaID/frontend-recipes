import { forwardRef } from "react";
import { cx } from "../../internal/cx";
import { CONTROL, Field, useFieldContext } from "../../internal/Field";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Renders a label and wires its htmlFor automatically. */
  label?: string;
  hint?: string;
  error?: string;
  size?: InputSize;
  /** Renders the optional badge. Ignored when `required` is set. */
  optional?: boolean;
  /** Rendered inside the control, before the text. */
  iconStart?: React.ReactNode;
  /** Rendered inside the control, after the text. */
  iconEnd?: React.ReactNode;
}

const SIZE = {
  sm: "min-h-control-sm px-2 py-1 text-small",
  md: "",
  lg: "min-h-control-lg px-4 py-3 text-base",
} satisfies Record<InputSize, string>;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  props,
  ref,
) {
  const {
    label,
    hint,
    error,
    size = "md",
    iconStart,
    iconEnd,
    optional,
    className,
    id,
    ...rest
  } = props;

  const fieldControl = (
    <InputControl
      ref={ref}
      size={size}
      iconStart={iconStart}
      iconEnd={iconEnd}
      className={className}
      id={id}
      {...rest}
      error={error}
    />
  );

  if (label === undefined) return fieldControl;

  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      id={id}
      optional={optional}
      disabled={rest.disabled}
    >
      {fieldControl}
    </Field>
  );
});

interface InputControlProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size: InputSize;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  error?: string;
}

const InputControl = forwardRef<HTMLInputElement, InputControlProps>(
  function InputControl(
    { size, iconStart, iconEnd, className, id, error, ...rest },
    ref,
  ) {
    const field = useFieldContext();
    const controlId = id ?? field?.controlId;
    const describedBy = field?.describedBy;
    const invalid = error !== undefined || field?.invalid || rest["aria-invalid"];

    const control = (
      <input
        ref={ref}
        id={controlId}
        className={cx(
          CONTROL,
          "block",
          SIZE[size],
          Boolean(iconStart) && "pl-9",
          Boolean(iconEnd) && "pr-9",
          className,
        )}
        aria-describedby={describedBy ?? rest["aria-describedby"]}
        aria-invalid={invalid ? true : undefined}
        aria-required={field?.required || rest["aria-required"] || undefined}
        {...rest}
      />
    );

    if (!iconStart && !iconEnd) return control;

    return (
      <span className="relative block [&>input]:w-full">
        {iconStart ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 inline-flex -translate-y-1/2 items-center text-subtle [&>svg]:size-4"
          >
            {iconStart}
          </span>
        ) : null}
        {control}
        {iconEnd ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 inline-flex -translate-y-1/2 items-center text-subtle [&>svg]:size-4"
          >
            {iconEnd}
          </span>
        ) : null}
      </span>
    );
  },
);
