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
        "fr-badge",
        `fr-badge--${tone}`,
        `fr-badge--${size}`,
        className,
      )}
      {...rest}
    >
      {dot ? <span aria-hidden="true" className="fr-badge__dot" /> : null}
      {children}
    </span>
  );
}
