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

function CardRoot({
  flush = false,
  raised = false,
  className,
  children,
  ...rest
}: CardProps): React.JSX.Element {
  return (
    <div
      className={cx("fr-card", flush && "fr-card--flush", raised && "fr-card--raised", className)}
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
    <div className={cx("fr-card__eyebrow fr-eyebrow", className)} {...rest}>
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
    <div className={cx("fr-card__header", className)} {...rest}>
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
    <div className={cx("fr-card__body", className)} {...rest}>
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
    <div className={cx("fr-card__footer", className)} {...rest}>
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
