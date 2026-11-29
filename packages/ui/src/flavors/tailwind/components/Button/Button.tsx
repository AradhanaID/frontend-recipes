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

/* `focus-visible:outline` is written long-hand because Tailwind's ring
   utilities draw a box-shadow, and this system's focus is an outline at an
   offset. */
const BASE = [
  "relative inline-flex items-center justify-center gap-2",
  "rounded-none border border-solid font-sans",
  "text-body font-semibold leading-none tracking-[-0.005em]",
  "whitespace-nowrap no-underline select-none cursor-pointer",
  "transition-colors duration-(--fr-duration-fast) ease-fr",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  "disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-ink disabled:border-disabled",
].join(" ");

const VARIANT = {
  primary: [
    "bg-accent text-accent-ink border-accent",
    "hover:not-disabled:bg-accent-hover hover:not-disabled:border-accent-hover",
    "active:not-disabled:bg-ink active:not-disabled:border-ink active:not-disabled:text-paper",
    "focus-visible:outline-ink",
  ].join(" "),
  secondary: [
    "bg-surface text-ink border-rule",
    "hover:not-disabled:bg-sunken",
    "active:not-disabled:bg-ink active:not-disabled:text-paper",
  ].join(" "),
  ghost: [
    "bg-transparent text-ink border-transparent",
    "hover:not-disabled:bg-sunken",
    "active:not-disabled:bg-rule-soft",
    "disabled:bg-transparent",
  ].join(" "),
  danger: [
    "bg-danger text-danger-ink border-danger",
    "hover:not-disabled:bg-ink hover:not-disabled:border-ink hover:not-disabled:text-paper",
    "focus-visible:outline-ink",
  ].join(" "),
} satisfies Record<ButtonVariant, string>;

const SIZE = {
  sm: "min-h-control-sm px-3 text-small",
  md: "min-h-control-md px-4",
  lg: "min-h-control-lg px-5 text-base",
} satisfies Record<ButtonSize, string>;

const ICON = "inline-flex flex-none items-center [&>svg]:size-4";

/** Everything both forms need to paint themselves, already destructured. */
interface Chrome {
  loading: boolean;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  children?: React.ReactNode;
}

function Spinner(): React.JSX.Element {
  return (
    <span
      aria-hidden="true"
      className="inline-flex flex-none motion-safe:animate-spin motion-reduce:[animation-duration:2s]"
    >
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
      {iconStart ? <span className={ICON}>{iconStart}</span> : null}
      <span className={loading ? "opacity-75" : undefined}>{children}</span>
      {iconEnd ? <span className={ICON}>{iconEnd}</span> : null}
    </>
  );
}

function classesFor(
  variant: ButtonVariant,
  size: ButtonSize,
  loading: boolean,
  fullWidth: boolean,
  className: string | undefined,
): string {
  return cx(
    BASE,
    VARIANT[variant],
    SIZE[size],
    fullWidth && "w-full",
    loading && "cursor-progress",
    className,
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
        className={cx(
          classesFor(variant, size, loading, fullWidth, className),
          "aria-disabled:cursor-not-allowed",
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
        className={classesFor(variant, size, loading, fullWidth, className)}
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
