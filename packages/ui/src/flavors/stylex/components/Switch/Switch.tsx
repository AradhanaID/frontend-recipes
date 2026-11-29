import { forwardRef } from "react";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";
import { fieldStyles } from "../../internal/Field";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  hint?: string;
  labelPosition?: "start" | "end";
}

const TRACK_WIDTH = "2.25rem";
const TRACK_HEIGHT = "1.25rem";
const THUMB_INSET = "2px";

const styles = stylex.create({
  switch: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.space1,
  },
  row: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.space2,
  },
  label: {
    fontSize: tokens.textBody,
    lineHeight: 1.5,
    color: tokens.ink,
    cursor: "pointer",
    userSelect: "none",
    order: 2,
  },
  labelStart: { order: 0 },
  labelDisabled: {
    color: tokens.disabledInk,
    cursor: "not-allowed",
  },
  /* The thumb is a ::after, so :checked alone moves it. */
  input: {
    appearance: "none",
    order: 1,
    flexShrink: 0,
    position: "relative",
    width: TRACK_WIDTH,
    height: TRACK_HEIGHT,
    margin: 0,
    backgroundColor: tokens.sunken,
    borderStyle: "solid",
    borderWidth: tokens.ruleWidth,
    borderColor: tokens.rule,
    borderRadius: tokens.radius,
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: tokens.durationBase,
    transitionTimingFunction: tokens.ease,
    "::after": {
      content: '""',
      position: "absolute",
      top: THUMB_INSET,
      left: THUMB_INSET,
      width: `calc(${TRACK_HEIGHT} - 6px)`,
      height: `calc(${TRACK_HEIGHT} - 6px)`,
      backgroundColor: tokens.ink,
      transitionProperty: "transform",
      transitionDuration: tokens.durationBase,
      transitionTimingFunction: tokens.ease,
    },
    ":checked": {
      backgroundColor: tokens.accentSoft,
      borderColor: tokens.accent,
      "::after": {
        backgroundColor: tokens.accent,
        transform: `translateX(calc(${TRACK_WIDTH} - ${TRACK_HEIGHT}))`,
      },
    },
    ":focus-visible": {
      outlineWidth: tokens.focusWidth,
      outlineStyle: "solid",
      outlineColor: tokens.accent,
      outlineOffset: tokens.focusOffset,
    },
    ":disabled": {
      backgroundColor: tokens.disabledSurface,
      borderColor: tokens.disabledInk,
      cursor: "not-allowed",
      "::after": { backgroundColor: tokens.disabledInk },
    },
  },
  inputAfterLabel: { order: 1 },
});

// A checkbox with role="switch": it participates in forms and is announced as a
// switch, while the track stays square rather than the usual capsule.
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  props,
  ref,
) {
  const { label, hint, labelPosition = "end", className, id, ...rest } = props;

  return (
    <div {...sx(className, styles.switch)}>
      <div {...stylex.props(styles.row)}>
        <input
          ref={ref}
          id={id}
          type="checkbox"
          role="switch"
          {...stylex.props(styles.input, styles.inputAfterLabel)}
          aria-describedby={hint && id ? `${id}-hint` : undefined}
          {...rest}
        />
        {label ? (
          <label
            {...stylex.props(
              styles.label,
              labelPosition === "start" && styles.labelStart,
              rest.disabled && styles.labelDisabled,
            )}
            htmlFor={id}
          >
            {label}
          </label>
        ) : null}
      </div>
      {hint ? (
        <p {...stylex.props(fieldStyles.hint)} id={id ? `${id}-hint` : undefined}>
          {hint}
        </p>
      ) : null}
    </div>
  );
});
