import { createContext, useContext, useId, useMemo } from "react";
import { cx } from "./cx";

interface FieldContextValue {
  controlId: string;
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

// Controls read their ids from the enclosing <Field> instead of rebuilding the
// label/hint/error wiring; null when used standalone.
export function useFieldContext(): FieldContextValue | null {
  return useContext(FieldContext);
}

/** The control box shared by Input, Select, and Textarea. */
export const CONTROL = [
  "w-full rounded-none bg-surface text-ink",
  "min-h-control-md border border-rule-soft px-3 py-2",
  "text-body leading-[1.4]",
  "placeholder:text-subtle",
  "transition-colors duration-(--fr-duration-fast) ease-fr",
  "hover:not-disabled:not-aria-invalid:border-rule-strong",
  "focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent",
  "aria-invalid:border-danger aria-invalid:focus-visible:outline-danger",
  "disabled:bg-disabled disabled:text-disabled-ink disabled:border-disabled disabled:cursor-not-allowed",
].join(" ");

/** The field classes a control outside this file needs. */
export const FIELD = {
  label:
    "flex items-baseline gap-2 text-small font-semibold text-ink",
  hint: "text-small leading-[1.4] text-muted",
  error:
    "flex items-baseline gap-1 text-small font-medium leading-[1.4] text-danger before:mr-0 before:inline-block before:size-1.5 before:flex-none before:-translate-y-px before:bg-danger before:content-['']",
  visuallyHidden:
    "absolute size-px overflow-hidden p-0 m-[-1px] whitespace-nowrap border-0 [clip-path:inset(50%)]",
};

export interface FieldProps {
  /** Visible label. Always rendered — a control without a name is a bug. */
  label: string;
  /** Supplemental guidance, announced via aria-describedby. */
  hint?: string;
  /** When present the control becomes invalid and this text is announced. */
  error?: string;
  /** Marks the control as required and shows a marker next to the label. */
  required?: boolean;
  disabled?: boolean;
  /** Renders the optional badge. Ignored when `required` is set. */
  optional?: boolean;
  /** Hides the label visually but keeps it for assistive technology. */
  hideLabel?: boolean;
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function Field({
  label,
  hint,
  error,
  required = false,
  disabled = false,
  optional = false,
  hideLabel = false,
  id,
  className,
  children,
}: FieldProps): React.JSX.Element {
  const generatedId = useId();
  const controlId = id ?? `fr-field-${generatedId}`;
  const hintId = `${controlId}-hint`;
  const errorId = `${controlId}-error`;

  const describedBy = useMemo(() => {
    const ids: string[] = [];
    if (hint) ids.push(hintId);
    if (error) ids.push(errorId);
    return ids.length > 0 ? ids.join(" ") : undefined;
  }, [hint, error, hintId, errorId]);

  const contextValue = useMemo<FieldContextValue>(
    () => ({
      controlId,
      describedBy,
      invalid: Boolean(error),
      required,
      disabled,
    }),
    [controlId, describedBy, error, required, disabled],
  );

  return (
    <FieldContext.Provider value={contextValue}>
      <div className={cx("flex min-w-0 flex-col gap-2", className)}>
        <label
          className={cx(FIELD.label, hideLabel && FIELD.visuallyHidden)}
          htmlFor={controlId}
        >
          {label}
          {required ? (
            <span aria-hidden="true" className="font-bold leading-none text-danger">
              *
            </span>
          ) : optional ? (
            <span className="text-micro font-normal tracking-micro text-subtle uppercase">
              Optional
            </span>
          ) : null}
        </label>

        {children}

        {hint && !error ? (
          <p className={FIELD.hint} id={hintId}>
            {hint}
          </p>
        ) : null}
        {error ? (
          <p className={FIELD.error} id={errorId} role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </FieldContext.Provider>
  );
}
