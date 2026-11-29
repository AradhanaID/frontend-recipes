import { cx } from "../../internal/cx";
import styles from "./badge.module.css";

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

const TONE_CLASS= {
  neutral: styles.toneNeutral,
  accent: styles.toneAccent,
  success: styles.toneSuccess,
  warning: styles.toneWarning,
  danger: styles.toneDanger,
} satisfies Record<BadgeTone, string | undefined>;

const SIZE_CLASS= {
  sm: styles.sizeSm,
  md: styles.sizeMd,
} satisfies Record<BadgeSize, string | undefined>;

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
    <span
      className={cx(styles.badge, TONE_CLASS[tone], SIZE_CLASS[size], className)}
      {...rest}
    >
      {dot ? <span aria-hidden="true" className={styles.dot} /> : null}
      {children}
    </span>
  );
}
