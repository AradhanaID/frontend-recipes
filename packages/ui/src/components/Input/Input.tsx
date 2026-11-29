import { cx } from "../../internal/cx";
import { Field, useFieldContext } from "../../internal/Field";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps
  extends Omit<React.ComponentProps<"input">, "size"> {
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

export function Input({
  label,
  hint,
  error,
  size = "md",
  iconStart,
  iconEnd,
  optional,
  className,
  id,
  ref,
  ...rest
}: InputProps): React.JSX.Element {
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
}

interface InputControlProps extends Omit<React.ComponentProps<"input">, "size"> {
  size: InputSize;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  error?: string;
}

function InputControl({
  size,
  iconStart,
  iconEnd,
  className,
  id,
  error,
  ref,
  ...rest
}: InputControlProps): React.JSX.Element {
  const field = useFieldContext();
  const controlId = id ?? field?.controlId;
  const describedBy = field?.describedBy;
  const invalid = error !== undefined || field?.invalid || rest["aria-invalid"];

  const control = (
    <input
      ref={ref}
      id={controlId}
      className={cx(
        "fr-control",
        "fr-input",
        `fr-input--${size}`,
        Boolean(iconStart) && "fr-input--has-start",
        Boolean(iconEnd) && "fr-input--has-end",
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
    <span className="fr-input__wrap">
      {iconStart ? (
        <span aria-hidden="true" className="fr-input__icon fr-input__icon--start">
          {iconStart}
        </span>
      ) : null}
      {control}
      {iconEnd ? (
        <span aria-hidden="true" className="fr-input__icon fr-input__icon--end">
          {iconEnd}
        </span>
      ) : null}
    </span>
  );
}
