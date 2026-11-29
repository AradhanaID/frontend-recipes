import { cx } from "../../internal/cx";
import styles from "./button.module.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

/** Whichever element a branch renders, so the ref is the union of both. */
type ButtonNode = HTMLButtonElement | HTMLAnchorElement;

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
  /** Points at the rendered `<a>` or `<button>`, whichever this instance is. */
  ref?: React.Ref<ButtonNode>;
}

type ButtonAsButton = BaseProps &
  Omit<React.ComponentProps<"button">, keyof BaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<React.ComponentProps<"a">, keyof BaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASS = {
  primary: styles.variantPrimary,
  secondary: styles.variantSecondary,
  ghost: styles.variantGhost,
  danger: styles.variantDanger,
} satisfies Record<ButtonVariant, string | undefined>;

const SIZE_CLASS = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
} satisfies Record<ButtonSize, string | undefined>;

/** Everything both forms need to paint themselves, already destructured. */
interface Chrome {
  loading: boolean;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  children?: React.ReactNode;
}

function Spinner(): React.JSX.Element {
  return (
    <span aria-hidden="true" className={styles.spinner}>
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
      {iconStart ? <span className={styles.icon}>{iconStart}</span> : null}
      <span className={styles.label}>{children}</span>
      {iconEnd ? <span className={styles.icon}>{iconEnd}</span> : null}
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
    styles.button,
    VARIANT_CLASS[variant],
    SIZE_CLASS[size],
    fullWidth && styles.full,
    loading && styles.loading,
    className,
  );
}

// A callback ref is assignable to both `<a ref>` and `<button ref>`; a
// `Ref<A | B>` narrows to neither, which would need a cast.
function refSetter<T>(ref: React.Ref<T> | undefined): (node: T | null) => void {
  return (node) => {
    if (typeof ref === "function") ref(node);
    else if (ref !== null && ref !== undefined) ref.current = node;
  };
}

type ButtonAnchorProps = Omit<ButtonAsLink, "ref"> & {
  ref?: React.Ref<HTMLAnchorElement>;
};

function ButtonAnchor({
  ref,
  ...props
}: ButtonAnchorProps): React.JSX.Element {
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

  const classes = classesFor(variant, size, loading, fullWidth, className);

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
      <Content loading={loading} iconStart={iconStart} iconEnd={iconEnd}>
        {children}
      </Content>
    </a>
  );
}

type ButtonElementProps = Omit<ButtonAsButton, "ref"> & {
  ref?: React.Ref<HTMLButtonElement>;
};

function ButtonElement({
  ref,
  ...props
}: ButtonElementProps): React.JSX.Element {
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

  const classes = classesFor(variant, size, loading, fullWidth, className);

  return (
    <button
      ref={ref}
      type={type ?? "button"}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...buttonRest}
    >
      <Content loading={loading} iconStart={iconStart} iconEnd={iconEnd}>
        {children}
      </Content>
    </button>
  );
}

// The union is narrowed once, on `typeof href`, so each branch owns exactly one
// element's props. `refSetter` is what lets the union ref reach either element.
export function Button(props: ButtonProps): React.JSX.Element {
  if (typeof props.href === "string") {
    const { ref, ...anchorProps } = props;
    return <ButtonAnchor {...anchorProps} ref={refSetter(ref)} />;
  }

  const { ref, ...buttonProps } = props;
  return <ButtonElement {...buttonProps} ref={refSetter(ref)} />;
}
