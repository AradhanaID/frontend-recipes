import { forwardRef } from "react";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";
import {
  Field,
  controlStyles,
  useFieldContext,
} from "../../internal/Field";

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

const styles = stylex.create({
  input: { display: "block" },
  sizeSm: {
    minHeight: tokens.controlSm,
    paddingBlock: tokens.space1,
    paddingInline: tokens.space2,
    fontSize: tokens.textSmall,
  },
  sizeLg: {
    minHeight: tokens.controlLg,
    paddingBlock: tokens.space3,
    paddingInline: tokens.space4,
    fontSize: "1rem",
  },
  hasStart: { paddingLeft: "2.25rem" },
  hasEnd: { paddingRight: "2.25rem" },
  wrap: { position: "relative", display: "block" },
  fullWidth: { width: "100%" },
  icon: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    display: "inline-flex",
    alignItems: "center",
    color: tokens.inkSubtle,
    pointerEvents: "none",
    "> svg": { width: "1rem", height: "1rem" },
  },
  iconStart: { left: tokens.space3 },
  iconEnd: { right: tokens.space3 },
});

const SIZE = {
  sm: styles.sizeSm,
  md: null,
  lg: styles.sizeLg,
} satisfies Record<InputSize, stylex.StyleXStyles | null>;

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
        {...sx(
          className,
          controlStyles.control,
          styles.input,
          SIZE[size],
          styles.fullWidth,
          Boolean(iconStart) && styles.hasStart,
          Boolean(iconEnd) && styles.hasEnd,
        )}
        aria-describedby={describedBy ?? rest["aria-describedby"]}
        aria-invalid={invalid ? true : undefined}
        aria-required={field?.required || rest["aria-required"] || undefined}
        {...rest}
      />
    );

    if (!iconStart && !iconEnd) return control;

    return (
      <span {...stylex.props(styles.wrap)}>
        {iconStart ? (
          <span
            aria-hidden="true"
            {...stylex.props(styles.icon, styles.iconStart)}
          >
            {iconStart}
          </span>
        ) : null}
        {control}
        {iconEnd ? (
          <span aria-hidden="true" {...stylex.props(styles.icon, styles.iconEnd)}>
            {iconEnd}
          </span>
        ) : null}
      </span>
    );
  },
);
