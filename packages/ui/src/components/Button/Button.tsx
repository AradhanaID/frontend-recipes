import { forwardRef } from "react";
import { cx } from "../../internal/cx";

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

interface Chrome {
  classes: string;
  loading: boolean;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  children?: React.ReactNode;
}

function Spinner(): React.JSX.Element {
  return (
    <span aria-hidden="true" className="fr-button__spinner">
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

function Content({
  loading,
  iconStart,
  iconEnd,
  children,
}: Chrome): React.JSX.Element {
  return (
    <>
      {loading ? <Spinner /> : null}
      {iconStart ? <span className="fr-button__icon">{iconStart}</span> : null}
      <span className="fr-button__label">{children}</span>
      {iconEnd ? <span className="fr-button__icon">{iconEnd}</span> : null}
    </>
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

    const classes = cx(
      "fr-button",
      `fr-button--${variant}`,
      `fr-button--${size}`,
      fullWidth && "fr-button--full",
      loading && "fr-button--loading",
      className,
    );

    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        aria-busy={loading || undefined}
        aria-disabled={loading || undefined}
        tabIndex={loading ? -1 : undefined}
        {...anchorRest}
      >
        <Content
          classes={classes}
          loading={loading}
          iconStart={iconStart}
          iconEnd={iconEnd}
        >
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

    const classes = cx(
      "fr-button",
      `fr-button--${variant}`,
      `fr-button--${size}`,
      fullWidth && "fr-button--full",
      loading && "fr-button--loading",
      className,
    );

    return (
      <button
        ref={ref}
        type={type ?? "button"}
        className={classes}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...buttonRest}
      >
        <Content
          classes={classes}
          loading={loading}
          iconStart={iconStart}
          iconEnd={iconEnd}
        >
          {children}
        </Content>
      </button>
    );
  },
);

// The union is narrowed once, on `typeof href`, so each branch owns exactly one
// element's props and ref and needs no assertion. A union ref would not narrow.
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
