import { createContext, useContext, useId, useMemo } from "react";
import styles from "./field.module.css";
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
      <div className={cx(styles.field, className)}>
        <label
          className={cx(styles.label, hideLabel && styles.visuallyHidden)}
          htmlFor={controlId}
        >
          {label}
          {required ? (
            <span aria-hidden="true" className={styles.required}>
              *
            </span>
          ) : optional ? (
            <span className={styles.optional}>Optional</span>
          ) : null}
        </label>

        {children}

        {hint && !error ? (
          <p className={styles.hint} id={hintId}>
            {hint}
          </p>
        ) : null}
        {error ? (
          <p className={styles.error} id={errorId} role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </FieldContext.Provider>
  );
}

/** Field classes a control outside this file needs — the hint and the error. */
export const fieldStyles = styles;
