import { forwardRef, useId } from "react";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";
import {
  Field,
  controlStyles,
  useFieldContext,
} from "../../internal/Field";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  /** Renders the optional badge. Ignored when `required` is set. */
  optional?: boolean;
  /** Adds a character counter beneath the control. */
  showCount?: boolean;
}

const styles = stylex.create({
  textarea: {
    display: "block",
    minHeight: "6.5rem",
    padding: tokens.space3,
    resize: "vertical",
    lineHeight: tokens.leadingBody,
  },
  count: {
    alignSelf: "flex-end",
    fontFamily: tokens.fontMono,
    fontSize: tokens.textMicro,
    letterSpacing: "0.02em",
    color: tokens.inkSubtle,
    fontVariantNumeric: "tabular-nums",
  },
});

// Resizes vertically only; horizontal resizing would break the ruled column.
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(props, ref) {
    const { label, hint, error, className, id, showCount, optional, ...rest } =
      props;

    const control = (
      <TextareaControl
        ref={ref}
        id={id}
        className={className}
        error={error}
        showCount={showCount}
        {...rest}
      />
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

interface TextareaControlProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  showCount?: boolean;
}

// Must be a separate component from the one rendering the provider, or the
// context is still null when it reads it.
const TextareaControl = forwardRef<HTMLTextAreaElement, TextareaControlProps>(
  function TextareaControl(
    { className, id, error, showCount = false, value, defaultValue, ...rest },
    ref,
  ) {
    const field = useFieldContext();
    const generatedId = useId();
    const controlId = id ?? field?.controlId ?? `fr-textarea-${generatedId}`;
    const length = String(value ?? defaultValue ?? "").length;

    return (
      <>
        <textarea
          ref={ref}
          id={controlId}
          value={value}
          defaultValue={defaultValue}
          {...sx(className, controlStyles.control, styles.textarea)}
          aria-describedby={field?.describedBy ?? rest["aria-describedby"]}
          aria-invalid={error !== undefined || field?.invalid ? true : undefined}
          aria-required={field?.required || rest["aria-required"] || undefined}
          {...rest}
        />
        {showCount && rest.maxLength !== undefined ? (
          <span {...stylex.props(styles.count)} aria-hidden="true">
            {length} / {rest.maxLength}
          </span>
        ) : null}
      </>
    );
  },
);
