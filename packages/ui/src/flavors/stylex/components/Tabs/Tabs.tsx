import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useRef,
} from "react";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";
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

const styles = stylex.create({
  tabs: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },
  tabsVertical: {
    flexDirection: "row",
    gap: tokens.space5,
  },
  list: {
    display: "flex",
    alignItems: "stretch",
    gap: 0,
    borderBottomWidth: tokens.ruleWidth,
    borderBottomStyle: "solid",
    borderBottomColor: tokens.ruleSoft,
    overflowX: "auto",
    scrollbarWidth: "none",
  },
  listVertical: {
    flexDirection: "column",
    flexShrink: 0,
    borderBottomWidth: 0,
    borderRightWidth: tokens.ruleWidth,
    borderRightStyle: "solid",
    borderRightColor: tokens.ruleSoft,
    overflowX: "visible",
    overflowY: "visible",
  },
  trigger: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: tokens.space2,
    paddingBlock: tokens.space3,
    paddingInline: tokens.space4,
    marginBottom: "-1px",
    backgroundColor: "transparent",
    borderWidth: 0,
    borderBottomWidth: 2,
    borderBottomStyle: "solid",
    borderBottomColor: "transparent",
    color: tokens.inkMuted,
    fontSize: tokens.textSmall,
    fontWeight: tokens.weightSemibold,
    letterSpacing: "0.01em",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transitionProperty: "color, border-color, background-color",
    transitionDuration: tokens.durationFast,
    transitionTimingFunction: tokens.ease,
    ":hover:not(:disabled)": {
      color: tokens.ink,
      backgroundColor: tokens.sunken,
    },
    ":focus-visible": {
      outlineWidth: tokens.focusWidth,
      outlineStyle: "solid",
      outlineColor: tokens.accent,
      outlineOffset: "calc(var(--fr-focus-offset) * -1)",
      zIndex: 1,
    },
    ":disabled": {
      color: tokens.disabledInk,
      cursor: "not-allowed",
    },
    "[aria-selected='true']": {
      color: tokens.ink,
      borderBottomColor: tokens.ink,
    },
  },
  triggerVertical: {
    justifyContent: "space-between",
    marginBottom: 0,
    marginRight: "-1px",
    borderBottomWidth: 0,
    borderRightWidth: 2,
    borderRightStyle: "solid",
    borderRightColor: "transparent",
    textAlign: "left",
    "[aria-selected='true']": {
      borderRightColor: tokens.ink,
      backgroundColor: tokens.sunken,
    },
  },
  count: {
    display: "inline-grid",
    placeItems: "center",
    minWidth: "1.25rem",
    height: "1.125rem",
    paddingInline: "0.25rem",
    backgroundColor: tokens.sunken,
    borderStyle: "solid",
    borderWidth: tokens.ruleWidth,
    borderColor: tokens.ruleSoft,
    borderRadius: tokens.radius,
    fontFamily: tokens.fontMono,
    fontSize: "0.625rem",
    fontWeight: tokens.weightMedium,
    fontVariantNumeric: "tabular-nums",
    color: tokens.inkMuted,
  },
  countSelected: {
    backgroundColor: tokens.ink,
    borderColor: tokens.ink,
    color: tokens.paper,
  },
  panel: {
    paddingTop: tokens.space5,
    minWidth: 0,
    ":focus-visible": {
      outlineWidth: tokens.focusWidth,
      outlineStyle: "solid",
      outlineColor: tokens.accent,
      outlineOffset: tokens.space1,
    },
  },
  panelVertical: {
    paddingTop: 0,
  },
});

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  children: React.ReactNode;
}

// Roving tabindex: only the active tab is in the tab order and the arrow keys
// move selection, as the ARIA authoring practices describe for a tablist.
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
        {...sx(className, styles.tabs, orientation === "vertical" && styles.tabsVertical)}
        {...rest}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export type TabsListProps = React.HTMLAttributes<HTMLDivElement>;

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
      {...sx(
        className,
        styles.list,
        !isHorizontal && styles.listVertical,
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
        {...sx(
          className,
          styles.trigger,
          context.orientation === "vertical" && styles.triggerVertical,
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
            {...stylex.props(styles.count, isSelected && styles.countSelected)}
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
      {...sx(
        className,
        styles.panel,
        context.orientation === "vertical" && styles.panelVertical,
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
