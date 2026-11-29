import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useRef,
} from "react";
import { cx } from "../../internal/cx";
import { useControllableState } from "../../internal/useControllableState";

interface TabsContextValue {
  value: string;
  setValue: (next: string) => void;
  baseId: string;
  orientation: "horizontal" | "vertical";
  registerTrigger: (value: string, node: HTMLButtonElement | null) => void;
  triggerRefs: React.RefObject<Map<string, HTMLButtonElement>>;
  order: React.RefObject<string[]>;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext(component: string): TabsContextValue {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error(`<${component}> must be rendered inside <Tabs>.`);
  }
  return context;
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  children: React.ReactNode;
}

// Roving tabindex, as the ARIA authoring practices describe. The two
// orientations diverge too far to share one class list.
export function Tabs({
  value,
  defaultValue,
  onValueChange,
  orientation = "horizontal",
  className,
  children,
  ...rest
}: TabsProps): React.JSX.Element {
  const state = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const baseId = useId();
  const triggerRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const order = useRef<string[]>([]);

  const registerTrigger = useCallback(
    (tabValue: string, node: HTMLButtonElement | null) => {
      if (node) {
        triggerRefs.current.set(tabValue, node);
        if (!order.current.includes(tabValue)) order.current.push(tabValue);
      } else {
        triggerRefs.current.delete(tabValue);
        order.current = order.current.filter((entry) => entry !== tabValue);
      }
    },
    [],
  );

  const contextValue: TabsContextValue = {
    value: state.value,
    setValue: state.setValue,
    baseId,
    orientation,
    registerTrigger,
    triggerRefs,
    order,
  };

  return (
    <TabsContext.Provider value={contextValue}>
      <div
        className={cx(
          "flex min-w-0",
          orientation === "vertical" ? "flex-row gap-5" : "flex-col",
          className,
        )}
        data-orientation={orientation}
        {...rest}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export type TabsListProps = React.HTMLAttributes<HTMLDivElement>;

const LIST_HORIZONTAL = [
  "flex items-stretch gap-0 overflow-x-auto",
  "border-b border-rule-soft",
  "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
].join(" ");

const LIST_VERTICAL = [
  "flex flex-none flex-col gap-0",
  "border-r border-rule-soft",
].join(" ");

export function TabsList({
  className,
  children,
  onKeyDown,
  ...rest
}: TabsListProps): React.JSX.Element {
  const context = useTabsContext("Tabs.List");
  const isHorizontal = context.orientation === "horizontal";

  const nextKey = isHorizontal ? "ArrowRight" : "ArrowDown";
  const prevKey = isHorizontal ? "ArrowLeft" : "ArrowUp";

  const onListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    const values = context.order.current;
    if (values.length === 0) return;

    const index = values.indexOf(context.value);
    let target: string | undefined;

    switch (event.key) {
      case nextKey:
        target = values[(index + 1) % values.length];
        break;
      case prevKey:
        target = values[(index - 1 + values.length) % values.length];
        break;
      case "Home":
        target = values[0];
        break;
      case "End":
        target = values[values.length - 1];
        break;
      default:
        return;
    }

    if (target === undefined) return;
    event.preventDefault();
    context.setValue(target);
    context.triggerRefs.current.get(target)?.focus();
  };

  return (
    <div
      role="tablist"
      aria-orientation={context.orientation}
      className={cx(
        isHorizontal ? LIST_HORIZONTAL : LIST_VERTICAL,
        className,
      )}
      onKeyDown={onListKeyDown}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface TabsTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  value: string;
  children: React.ReactNode;
  /** Optional count shown as a square counter after the label. */
  count?: number;
}

const TRIGGER = [
  "relative inline-flex items-center gap-2 px-4 py-3",
  "bg-transparent text-small font-semibold tracking-[0.01em] text-muted",
  "cursor-pointer whitespace-nowrap",
  "transition-colors duration-(--fr-duration-fast) ease-fr",
  "hover:not-disabled:bg-sunken hover:not-disabled:text-ink",
  "focus-visible:z-1 focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent",
  "disabled:cursor-not-allowed disabled:text-disabled-ink",
].join(" ");

const TRIGGER_HORIZONTAL = [
  TRIGGER,
  "-mb-px border-b-2 border-b-transparent",
  "aria-selected:text-ink aria-selected:border-b-ink",
].join(" ");

const TRIGGER_VERTICAL = [
  TRIGGER,
  "justify-between text-left",
  "-mr-px border-r-2 border-r-transparent",
  "aria-selected:bg-sunken aria-selected:border-r-ink",
].join(" ");

export const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(
  function TabsTrigger(
    { value, count, className, children, onClick, disabled, ...rest },
    ref,
  ) {
    const context = useTabsContext("Tabs.Trigger");
    const isSelected = context.value === value;

    const setNode = (node: HTMLButtonElement | null) => {
      context.registerTrigger(value, node);
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    return (
      <button
        ref={setNode}
        type="button"
        role="tab"
        id={`${context.baseId}-tab-${value}`}
        aria-selected={isSelected}
        aria-controls={`${context.baseId}-panel-${value}`}
        tabIndex={isSelected ? 0 : -1}
        disabled={disabled}
        className={cx(
          context.orientation === "vertical"
            ? TRIGGER_VERTICAL
            : TRIGGER_HORIZONTAL,
          className,
        )}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) context.setValue(value);
        }}
        {...rest}
      >
        <span>{children}</span>
        {count !== undefined ? (
          <span
            className={cx(
              "inline-grid h-[1.125rem] min-w-5 place-items-center rounded-none px-1",
              "border border-rule-soft bg-sunken",
              "font-mono text-nano font-medium tabular-nums text-muted",
              isSelected && "border-ink bg-ink text-paper",
            )}
            aria-hidden="true"
          >
            {count}
          </span>
        ) : null}
      </button>
    );
  },
);

export interface TabsPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  /** Keep the panel mounted while hidden, e.g. to preserve form state. */
  keepMounted?: boolean;
}

export function TabsPanel({
  value,
  keepMounted = false,
  className,
  children,
  ...rest
}: TabsPanelProps): React.JSX.Element | null {
  const context = useTabsContext("Tabs.Panel");
  const isSelected = context.value === value;

  if (!isSelected && !keepMounted) return null;

  return (
    <div
      role="tabpanel"
      id={`${context.baseId}-panel-${value}`}
      aria-labelledby={`${context.baseId}-tab-${value}`}
      hidden={!isSelected}
      tabIndex={isSelected ? 0 : -1}
      className={cx(
        "min-w-0 pt-5",
        "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent",
        context.orientation === "vertical" && "pt-0",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

Tabs.List = TabsList;
Tabs.Trigger = TabsTrigger;
Tabs.Panel = TabsPanel;
