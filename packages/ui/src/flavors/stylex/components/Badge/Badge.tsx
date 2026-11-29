import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";

export type BadgeTone =
  | "neutral"
  | "accent"
  | "success"
  | "warning"
  | "danger";

export type BadgeSize = "sm" | "md";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: BadgeSize;
  /** Renders a square status dot before the label. */
  dot?: boolean;
  /** Makes the badge pronounce itself as a status, not just a label. */
  children: React.ReactNode;
}

const styles = stylex.create({
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: tokens.space2,
    borderStyle: "solid",
    borderWidth: tokens.ruleWidth,
    borderColor: "currentColor",
    borderRadius: tokens.radius,
    fontSize: tokens.textMicro,
    fontWeight: tokens.weightSemibold,
    letterSpacing: tokens.trackingMicro,
    textTransform: "uppercase",
    lineHeight: 1.4,
    whiteSpace: "nowrap",
    verticalAlign: "middle",
  },
  sizeSm: {
    paddingBlock: "0.0625rem",
    paddingInline: "0.3125rem",
    fontSize: "0.625rem",
  },
  sizeMd: {
    paddingBlock: "0.125rem",
    paddingInline: "0.375rem",
  },
  dot: {
    width: "0.375rem",
    height: "0.375rem",
    flexShrink: 0,
    backgroundColor: "currentColor",
  },
  toneNeutral: {
    backgroundColor: tokens.sunken,
    borderColor: tokens.ruleSoft,
    color: tokens.inkMuted,
  },
  toneAccent: {
    backgroundColor: tokens.accentSoft,
    borderColor: tokens.accent,
    color: tokens.accent,
  },
  toneSuccess: {
    backgroundColor: tokens.successSoft,
    borderColor: tokens.success,
    color: tokens.success,
  },
  toneWarning: {
    backgroundColor: tokens.warningSoft,
    borderColor: tokens.warning,
    color: tokens.warning,
  },
  toneDanger: {
    backgroundColor: tokens.dangerSoft,
    borderColor: tokens.danger,
    color: tokens.danger,
  },
});

const TONE = {
  neutral: styles.toneNeutral,
  accent: styles.toneAccent,
  success: styles.toneSuccess,
  warning: styles.toneWarning,
  danger: styles.toneDanger,
} satisfies Record<BadgeTone, stylex.StyleXStyles>;

const SIZE = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
} satisfies Record<BadgeSize, stylex.StyleXStyles>;

/**
 * A small status marker. Square by definition — no pill shape, no radius.
 */
export function Badge({
  tone = "neutral",
  size = "md",
  dot = false,
  className,
  children,
  ...rest
}: BadgeProps): React.JSX.Element {
  return (
    <span {...sx(className, styles.badge, TONE[tone], SIZE[size])} {...rest}>
      {dot ? (
        <span aria-hidden="true" {...stylex.props(styles.dot)} />
      ) : null}
      {children}
    </span>
  );
}
