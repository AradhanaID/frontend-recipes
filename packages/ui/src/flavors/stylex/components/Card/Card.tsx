import {
  Children,
  cloneElement,
  isValidElement,
} from "react";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";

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

/* Sections read a variable the root declares, so `flush` on the root reaches
   every section without a global selector. */
const styles = stylex.create({
  card: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    backgroundColor: tokens.surface,
    borderStyle: "solid",
    borderWidth: tokens.ruleWidth,
    borderColor: tokens.rule,
    borderRadius: tokens.radius,
    overflow: "hidden",
    "--card-pad": tokens.space4,
    "--card-pad-y": tokens.space3,
  },
  flush: {
    "--card-pad": "0px",
    "--card-pad-y": "0px",
  },
  raised: {
    boxShadow: tokens.shadowHard,
  },
  eyebrow: {
    paddingBlock: "var(--card-pad-y)",
    paddingInline: "var(--card-pad)",
    borderBottomWidth: tokens.ruleWidth,
    borderBottomStyle: "solid",
    borderBottomColor: tokens.ruleSoft,
    backgroundColor: tokens.sunken,
    fontSize: tokens.textMicro,
    fontWeight: tokens.weightSemibold,
    letterSpacing: tokens.trackingMicro,
    textTransform: "uppercase",
    lineHeight: 1.2,
    color: tokens.inkMuted,
  },
  header: {
    padding: "var(--card-pad)",
    borderBottomWidth: tokens.ruleWidth,
    borderBottomStyle: "solid",
    borderBottomColor: tokens.ruleSoft,
    display: "flex",
    flexDirection: "column",
    gap: tokens.space1,
  },
  headerHeading: {
    fontSize: tokens.textH3,
    fontWeight: tokens.weightSemibold,
  },
  body: {
    padding: "var(--card-pad)",
    flex: "1 1 auto",
  },
  bodyText: {
    maxWidth: tokens.measure,
    color: tokens.inkMuted,
  },
  footer: {
    paddingBlock: "var(--card-pad-y)",
    paddingInline: "var(--card-pad)",
    borderTopWidth: tokens.ruleWidth,
    borderTopStyle: "solid",
    borderTopColor: tokens.ruleSoft,
    display: "flex",
    alignItems: "center",
    gap: tokens.space2,
  },
});

function CardRoot({
  flush = false,
  raised = false,
  className,
  children,
  ...rest
}: CardProps): React.JSX.Element {
  return (
    <div
      {...sx(className, styles.card, flush && styles.flush, raised && styles.raised)}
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
    <div {...sx(className, styles.eyebrow)} {...rest}>
      {children}
    </div>
  );
}

function Header({
  className,
  children,
  ...rest
}: CardSectionProps): React.JSX.Element {
  /* StyleX cannot style a child from its parent, so the heading among the
     children is cloned with the style here. That keeps Card.Header's API the
     same as the other flavors'. */
  const styled = Children.map(children, (child) => {
    if (
      isValidElement<{ className?: string }>(child) &&
      (child.type === "h2" || child.type === "h3")
    ) {
      return cloneElement(child, {
        ...child.props,
        ...stylex.props(styles.headerHeading),
      });
    }
    return child;
  });

  return (
    <div {...sx(className, styles.header)} {...rest}>
      {styled}
    </div>
  );
}

function Body({
  className,
  children,
  ...rest
}: CardSectionProps): React.JSX.Element {
  /* StyleX cannot style a child from its parent, so the paragraphs are styled
     here. That keeps Card.Body's API the same as the other flavors'. */
  const styled = Children.map(children, (child) => {
    if (isValidElement<{ className?: string }>(child) && child.type === "p") {
      return cloneElement(child, { ...child.props, ...stylex.props(styles.bodyText) });
    }
    return child;
  });

  return (
    <div {...sx(className, styles.body)} {...rest}>
      {styled}
    </div>
  );
}

function Footer({
  className,
  children,
  ...rest
}: CardSectionProps): React.JSX.Element {
  return (
    <div {...sx(className, styles.footer)} {...rest}>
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
