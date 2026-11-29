import { useCallback, useEffect, useRef, useState } from "react";

export interface UseControllableStateOptions<T> {
  value?: T;
  defaultValue: T;
  onChange?: (next: T) => void;
}

export interface ControllableState<T> {
  value: T;
  setValue: (next: T | ((prev: T) => T)) => void;
}

// Two functional updates in one tick both resolve against the committed value,
// so the second wins; pass `value` if you need batched updates.
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T>): ControllableState<T> {
  const isControlled = value !== undefined;
  const [uncontrolled, setUncontrolled] = useState<T>(defaultValue);
  const current = isControlled ? value : uncontrolled;

  const onChangeRef = useRef(onChange);
  // Assigned in an effect, never during render, so `setValue` can stay stable.
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolved = isUpdater(next) ? next(current) : next;
      if (Object.is(resolved, current)) return;
      if (!isControlled) setUncontrolled(resolved);
      onChangeRef.current?.(resolved);
    },
    [current, isControlled],
  );

  return { value: current, setValue };
}

// `typeof x === "function"` does not narrow a union that includes `T` when `T`
// could itself be callable, so the guard states that case and leaves the rest.
function isUpdater<T>(value: T | ((prev: T) => T)): value is (prev: T) => T {
  return typeof value === "function";
}
