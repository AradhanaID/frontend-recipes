import { cx } from "../../internal/cx";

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

const TONE: Record<BadgeTone, string> = {
  neutral: "bg-sunken border-rule-soft text-muted",
  accent: "bg-accent-soft border-accent text-accent",
  success: "bg-success-soft border-success text-success",
  warning: "bg-warning-soft border-warning text-warning",
  danger: "bg-danger-soft border-danger text-danger",
};

const SIZE: Record<BadgeSize, string> = {
  sm: "px-[0.3125rem] py-[0.0625rem] text-nano",
  md: "px-1.5 py-0.5",
};

// Every class below is a token name from theme.css. The two arbitrary values in
// SIZE are the 1px hairline paddings the scale has no step for.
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
      className={cx(
        "inline-flex items-center gap-2 border align-middle whitespace-nowrap",
        "text-micro font-semibold uppercase leading-[1.4] tracking-micro",
        TONE[tone],
        SIZE[size],
        className,
      )}
      {...rest}
    >
      {dot ? <span aria-hidden="true" className="size-1.5 flex-none bg-current" /> : null}
      {children}
    </span>
  );
}
