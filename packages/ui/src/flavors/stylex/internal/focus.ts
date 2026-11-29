import { useCallback, useEffect, useRef } from "react";

const FOCUSABLE = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "object",
  "embed",
  "audio[controls]",
  "video[controls]",
  "summary",
  "[contenteditable]:not([contenteditable='false'])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function isVisible(element: HTMLElement): boolean {
  if (element.hasAttribute("hidden")) return false;
  const rect = element.getBoundingClientRect();
  // jsdom reports zero-sized rects for everything, so `offsetParent` is the fallback.
  return rect.width > 0 || rect.height > 0 || element.offsetParent !== null;
}

export function getFocusable(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  const found = Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE),
  );
  const visible = found.filter(isVisible);
  return visible.length > 0 ? visible : found;
}

export interface FocusTrap {
  /** Attach to the container's onKeyDown to cycle Tab within it. */
  onKeyDown: (event: React.KeyboardEvent) => void;
}

// Confines Tab to `containerRef` while `active`, moving focus in on activation
// and returning it to the trigger on deactivation.
export function useFocusTrap(
  active: boolean,
  containerRef: React.RefObject<HTMLElement | null>,
): FocusTrap {
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const focused = document.activeElement;
    previouslyFocused.current = focused instanceof HTMLElement ? focused : null;

    const container = containerRef.current;
    if (container) {
      // Without the scope region, focus lands on the header close button and a
      // reflexive Enter dismisses the dialog the user just opened.
      const scoped = container.querySelector<HTMLElement>("[data-focus-scope]");
      const autofocus =
        container.querySelector<HTMLElement>("[data-autofocus]") ??
        (scoped ? getFocusable(scoped)[0] : undefined) ??
        getFocusable(container)[0] ??
        container;
      if (autofocus === container && !container.hasAttribute("tabindex")) {
        container.setAttribute("tabindex", "-1");
      }
      autofocus.focus({ preventScroll: true });
    }

    return () => {
      const previous = previouslyFocused.current;
      if (previous && document.contains(previous)) {
        previous.focus({ preventScroll: true });
      }
    };
  }, [active, containerRef]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (!active || event.key !== "Tab") return;
      const container = containerRef.current;
      if (!container) return;

      const focusable = getFocusable(container);
      if (focusable.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }

      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (activeElement === first || !container.contains(activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (activeElement === last || !container.contains(activeElement)) {
        event.preventDefault();
        first.focus();
      }
    },
    [active, containerRef],
  );

  return { onKeyDown };
}

// Reference-counted so nested overlays do not fight over `body` overflow.
let scrollLocks = 0;
let originalOverflow = "";
let originalPaddingRight = "";

export function useScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) return;

    if (scrollLocks === 0) {
      const { body } = document;
      originalOverflow = body.style.overflow;
      originalPaddingRight = body.style.paddingRight;
      // Replacing the scrollbar with padding keeps the page from shifting left.
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      body.style.overflow = "hidden";
      if (scrollbar > 0) {
        body.style.paddingRight = `${scrollbar}px`;
      }
    }
    scrollLocks += 1;

    return () => {
      scrollLocks -= 1;
      if (scrollLocks === 0) {
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
      }
    };
  }, [active]);
}
