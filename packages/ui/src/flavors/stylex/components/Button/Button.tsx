import { forwardRef } from "react";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Swaps the label for a spinner and blocks activation. Width stays stable. */
  loading?: boolean;
  fullWidth?: boolean;
  /** Rendered before the label. Use a 16px square svg. */
  iconStart?: React.ReactNode;
  /** Rendered after the label. */
  iconEnd?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const spin = stylex.keyframes({
  to: { transform: "rotate(360deg)" },
});

/* StyleX wants the pseudo-class as an object key, not a prefix on the rule. */
const styles = stylex.create({
  button: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: tokens.space2,
    minHeight: tokens.controlMd,
    paddingInline: tokens.space4,
    paddingBlock: 0,
    borderStyle: "solid",
    borderWidth: tokens.ruleWidth,
    borderColor: "transparent",
    borderRadius: tokens.radius,
    fontFamily: tokens.fontSans,
    fontSize: tokens.textBody,
    fontWeight: tokens.weightSemibold,
    letterSpacing: "-0.005em",
    lineHeight: 1,
    textDecoration: "none",
    whiteSpace: "nowrap",
    cursor: "pointer",
    userSelect: "none",
    transitionProperty: "background-color, color, border-color",
    transitionDuration: tokens.durationFast,
    transitionTimingFunction: tokens.ease,
    outlineStyle: "none",
    ":focus-visible": {
      outlineWidth: tokens.focusWidth,
      outlineStyle: "solid",
      outlineColor: tokens.accent,
      outlineOffset: tokens.focusOffset,
    },
  },

  /* Sizes restate the height and padding from the base rule. */
  sizeSm: {
    minHeight: tokens.controlSm,
    paddingInline: tokens.space3,
    fontSize: tokens.textSmall,
  },
  sizeLg: {
    minHeight: tokens.controlLg,
    paddingInline: tokens.space5,
    fontSize: "1rem",
  },
  full: {
    width: "100%",
  },
  loading: {
    cursor: "progress",
  },

  primary: {
    backgroundColor: tokens.accent,
    color: tokens.accentInk,
    borderColor: tokens.accent,
    ":hover:not(:disabled)": {
      backgroundColor: tokens.accentHover,
      borderColor: tokens.accentHover,
    },
    ":active:not(:disabled)": {
      backgroundColor: tokens.ink,
      borderColor: tokens.ink,
      color: tokens.paper,
    },
    // A ring in the accent colour would vanish against an accent fill.
    ":focus-visible": { outlineColor: tokens.ink },
  },
  secondary: {
    backgroundColor: tokens.surface,
    color: tokens.ink,
    borderColor: tokens.rule,
    ":hover:not(:disabled)": { backgroundColor: tokens.sunken },
    ":active:not(:disabled)": {
      backgroundColor: tokens.ink,
      color: tokens.paper,
    },
  },
  ghost: {
    backgroundColor: "transparent",
    color: tokens.ink,
    borderColor: "transparent",
    ":hover:not(:disabled)": { backgroundColor: tokens.sunken },
    ":active:not(:disabled)": { backgroundColor: tokens.ruleSoft },
  },
  danger: {
    backgroundColor: tokens.danger,
    color: tokens.dangerInk,
    borderColor: tokens.danger,
    ":hover:not(:disabled)": {
      backgroundColor: tokens.ink,
      borderColor: tokens.ink,
      color: tokens.paper,
    },
    ":focus-visible": { outlineColor: tokens.ink },
  },

  disabled: {
    ":disabled": {
      cursor: "not-allowed",
      backgroundColor: tokens.disabledSurface,
      color: tokens.disabledInk,
      borderColor: tokens.disabledSurface,
    },
  },
  ghostDisabled: {
    ":disabled": { backgroundColor: "transparent" },
  },

  labelDimmed: {
    opacity: 0.75,
  },
  icon: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    // A caller's icon is rendered at 16px without a wrapper class of its own.
    "> svg": { width: "1rem", height: "1rem" },
  },
  spinner: {
    display: "inline-flex",
    flexShrink: 0,
    animationName: spin,
    animationDuration: "700ms",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
    "@media (prefers-reduced-motion: reduce)": {
      animationDuration: "2s",
    },
  },
});

const VARIANT = {
  primary: styles.primary,
  secondary: styles.secondary,
  ghost: styles.ghost,
  danger: styles.danger,
} satisfies Record<ButtonVariant, stylex.StyleXStyles>;

const SIZE = {
  sm: styles.sizeSm,
  md: null,
  lg: styles.sizeLg,
} satisfies Record<ButtonSize, stylex.StyleXStyles | null>;

function Spinner(): React.JSX.Element {
  return (
    <span aria-hidden="true" {...stylex.props(styles.spinner)}>
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
        <rect
          x="1.5"
          y="1.5"
          width="13"
          height="13"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="26 26"
          strokeDashoffset="13"
        />
      </svg>
    </span>
  );
}

/** Everything both forms need to paint themselves, already destructured. */
interface Chrome {
  loading: boolean;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  children?: React.ReactNode;
}

function Content({
  loading,
  iconStart,
  iconEnd,
  children,
}: Chrome): React.JSX.Element {
  return (
    <>
      {loading ? <Spinner /> : null}
      {iconStart ? <span {...stylex.props(styles.icon)}>{iconStart}</span> : null}
      <span {...stylex.props(loading && styles.labelDimmed)}>{children}</span>
      {iconEnd ? <span {...stylex.props(styles.icon)}>{iconEnd}</span> : null}
    </>
  );
}

function stylesFor(
  variant: ButtonVariant,
  size: ButtonSize,
  loading: boolean,
  fullWidth: boolean,
  className: string | undefined,
  ghost: boolean,
) {
  return sx(
    className,
    styles.button,
    VARIANT[variant],
    SIZE[size],
    fullWidth && styles.full,
    loading && styles.loading,
    styles.disabled,
    ghost && styles.ghostDisabled,
  );
}

// A callback ref is assignable to both `<a ref>` and `<button ref>`; a
// `ForwardedRef<A | B>` narrows to neither, which would need a cast.
function refSetter<T>(ref: React.ForwardedRef<T>): (node: T | null) => void {
  return (node) => {
    if (typeof ref === "function") ref(node);
    else if (ref !== null && ref !== undefined) ref.current = node;
  };
}

const ButtonAnchor = forwardRef<HTMLAnchorElement, ButtonAsLink>(
  function ButtonAnchor(props, ref) {
    const {
      variant = "secondary",
      size = "md",
      loading = false,
      fullWidth = false,
      iconStart,
      iconEnd,
      className,
      children,
      href,
      ...anchorRest
    } = props;

    return (
      <a
        ref={ref}
        href={href}
        {...stylesFor(
          variant,
          size,
          loading,
          fullWidth,
          className,
          variant === "ghost",
        )}
        aria-busy={loading || undefined}
        aria-disabled={loading || undefined}
        tabIndex={loading ? -1 : undefined}
        {...anchorRest}
      >
        <Content loading={loading} iconStart={iconStart} iconEnd={iconEnd}>
          {children}
        </Content>
      </a>
    );
  },
);

const ButtonElement = forwardRef<HTMLButtonElement, ButtonAsButton>(
  function ButtonElement(props, ref) {
    const {
      variant = "secondary",
      size = "md",
      loading = false,
      fullWidth = false,
      iconStart,
      iconEnd,
      className,
      children,
      type,
      disabled,
      ...buttonRest
    } = props;

    return (
      <button
        ref={ref}
        type={type ?? "button"}
        {...stylesFor(
          variant,
          size,
          loading,
          fullWidth,
          className,
          variant === "ghost",
        )}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...buttonRest}
      >
        <Content loading={loading} iconStart={iconStart} iconEnd={iconEnd}>
          {children}
        </Content>
      </button>
    );
  },
);

// Renders an anchor when `href` is present and a button otherwise, so a link
// that acts like a button still looks like one without misreporting its role.
export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(props, ref) {
  const setRef = refSetter(ref);

  if (typeof props.href === "string") {
    return <ButtonAnchor {...props} ref={setRef} />;
  }

  return <ButtonElement {...props} ref={setRef} />;
});
