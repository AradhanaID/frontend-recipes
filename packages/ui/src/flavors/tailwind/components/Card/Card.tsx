import { cx } from "../../internal/cx";

interface CardSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Removes the internal padding so media can sit flush to the rule. */
  flush?: boolean;
  /** Adds the hard 3px offset shadow. Used sparingly. */
  raised?: boolean;
}

/* Sections read their padding from a variable the root declares, so `flush` on
   the root reaches a child without a global class. */

const PAD = "[--card-pad:1rem]";
const PAD_Y = "[--card-pad-y:0.75rem]";

function CardRoot({
  flush = false,
  raised = false,
  className,
  children,
  ...rest
}: CardProps): React.JSX.Element {
  return (
    <div
      className={cx(
        "relative flex flex-col overflow-hidden rounded-none border border-rule bg-surface",
        PAD,
        PAD_Y,
        flush && "[--card-pad:0px] [--card-pad-y:0px]",
        raised && "shadow-hard",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

function Eyebrow({
  className,
  children,
  ...rest
}: CardSectionProps): React.JSX.Element {
  return (
    <div
      className={cx(
        "border-b border-rule-soft bg-sunken",
        "px-(--card-pad) py-(--card-pad-y)",
        "text-micro font-semibold uppercase leading-[1.2] tracking-micro text-muted",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

function Header({
  className,
  children,
  ...rest
}: CardSectionProps): React.JSX.Element {
  return (
    <div
      className={cx(
        "flex flex-col gap-1 border-b border-rule-soft p-(--card-pad)",
        "[&>h2]:text-h3 [&>h3]:text-h3 [&>h2]:font-semibold [&>h3]:font-semibold",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

function Body({
  className,
  children,
  ...rest
}: CardSectionProps): React.JSX.Element {
  return (
    <div
      className={cx(
        "flex-auto p-(--card-pad)",
        "[&>p]:max-w-measure [&>p]:text-muted [&>p+p]:mt-3",
        "[&>.fill]:-m-(--card-pad)",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

function Footer({
  className,
  children,
  ...rest
}: CardSectionProps): React.JSX.Element {
  return (
    <div
      className={cx(
        "flex items-center gap-2 border-t border-rule-soft px-(--card-pad) py-(--card-pad-y)",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export const Card = Object.assign(CardRoot, {
  Eyebrow,
  Header,
  Body,
  Footer,
});
