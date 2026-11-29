import { createContext, useContext } from "react";
import * as stylex from "@stylexjs/stylex";
import { tokens } from "../../styles/tokens.stylex";
import { sx } from "../../internal/sx";

export interface TableProps
  extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Pins the header row while the body scrolls. */
  stickyHeader?: boolean;
  /** Makes numeric columns use tabular figures. Applied to cells manually. */
  numeric?: boolean;
  /** Wraps the table in a horizontally scrollable square frame. */
  scrollable?: boolean;
  children: React.ReactNode;
}

const styles = stylex.create({
  scroll: {
    width: "100%",
    overflowX: "auto",
    borderStyle: "solid",
    borderWidth: tokens.ruleWidth,
    borderColor: tokens.rule,
    borderRadius: tokens.radius,
    backgroundColor: tokens.surface,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: tokens.textSmall,
    textAlign: "left",
  },
  head: {
    // Empty on purpose: the header cells carry the treatment.
  },
  body: {
    // Empty on purpose: the compound API needs the key to exist.
  },
  row: {
    transitionProperty: "background-color",
    transitionDuration: tokens.durationFast,
    transitionTimingFunction: tokens.ease,
    ":hover": { backgroundColor: tokens.sunken },
  },
  rowSelected: {
    backgroundColor: tokens.accentSoft,
    ":hover": { backgroundColor: tokens.accentSoft },
  },
  cell: {
    padding: tokens.space3,
    borderBottomWidth: tokens.ruleWidth,
    borderBottomStyle: "solid",
    borderBottomColor: tokens.ruleSoft,
    verticalAlign: "middle",
    color: tokens.ink,
    lineHeight: 1.4,
    // The last row sits on the frame's own edge; a second rule there doubles it.
    ":where(tbody tr:last-child > td)&": { borderBottomWidth: 0 },
  },
  cellHead: {
    position: "relative",
    top: 0,
    zIndex: 10,
    backgroundColor: tokens.sunken,
    borderBottomColor: tokens.rule,
    fontSize: tokens.textMicro,
    fontWeight: tokens.weightSemibold,
    letterSpacing: tokens.trackingMicro,
    textTransform: "uppercase",
    color: tokens.inkMuted,
    whiteSpace: "nowrap",
  },
  /* StyleX resolves competing styles by specificity, not order, so an override
     has to restate the whole shorthand group. */
  cellHeadSticky: {
    position: "sticky",
    top: 0,
  },
  numeric: {
    textAlign: "right",
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: '"tnum" 1',
  },
  mono: {
    fontFamily: tokens.fontMono,
    fontSize: tokens.textMicro,
    letterSpacing: "0.01em",
  },
  caption: {
    captionSide: "bottom",
    paddingBlock: tokens.space2,
    paddingInline: tokens.space3,
    fontSize: tokens.textMicro,
    color: tokens.inkSubtle,
    textAlign: "left",
    borderTopWidth: tokens.ruleWidth,
    borderTopStyle: "solid",
    borderTopColor: tokens.ruleSoft,
  },
});

/* A StyleX prop cannot reach a child, so the header treatment travels by
   context to keep `<Table stickyHeader>` a single prop. */
const TableContext = createContext<{ stickyHeader: boolean }>({
  stickyHeader: false,
});

function TableRoot({
  stickyHeader = false,
  scrollable = false,
  className,
  children,
  ...rest
}: TableProps): React.JSX.Element {
  const table = (
    <table {...sx(className, styles.table)} {...rest}>
      {children}
    </table>
  );

  const framed = scrollable ? (
    <div {...stylex.props(styles.scroll)}>{table}</div>
  ) : (
    table
  );

  return (
    <TableContext.Provider value={{ stickyHeader }}>
      {framed}
    </TableContext.Provider>
  );
}

function Head({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLTableSectionElement>): React.JSX.Element {
  return (
    <thead {...sx(className, styles.head)} {...rest}>
      {children}
    </thead>
  );
}

function Body({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLTableSectionElement>): React.JSX.Element {
  return (
    <tbody {...sx(className, styles.body)} {...rest}>
      {children}
    </tbody>
  );
}

function Row({
  className,
  selected = false,
  children,
  ...rest
}: React.HTMLAttributes<HTMLTableRowElement> & { selected?: boolean }): React.JSX.Element {
  return (
    <tr
      {...sx(className, styles.row, selected && styles.rowSelected)}
      aria-selected={selected || undefined}
      {...rest}
    >
      {children}
    </tr>
  );
}

interface CellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  /** Right-aligns and uses tabular figures. Use for money and counts. */
  numeric?: boolean;
}

function HeaderCell({
  className,
  numeric = false,
  children,
  ...rest
}: CellProps & React.ThHTMLAttributes<HTMLTableCellElement>): React.JSX.Element {
  const { stickyHeader } = useContext(TableContext);
  return (
    <th
      scope="col"
      {...sx(
        className,
        styles.cell,
        styles.cellHead,
        stickyHeader && styles.cellHeadSticky,
        numeric && styles.numeric,
      )}
      {...rest}
    >
      {children}
    </th>
  );
}

function Cell({
  className,
  numeric = false,
  children,
  ...rest
}: CellProps): React.JSX.Element {
  return (
    <td
      {...sx(className, styles.cell, numeric && styles.numeric)}
      {...rest}
    >
      {children}
    </td>
  );
}

function Caption({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLTableCaptionElement>): React.JSX.Element {
  return (
    <caption {...sx(className, styles.caption)} {...rest}>
      {children}
    </caption>
  );
}

export const Table = Object.assign(TableRoot, {
  Head,
  Body,
  Row,
  HeaderCell,
  Cell,
  Caption,
  /** Put this on a cell that holds an identifier — mono, small, tracked. */
  mono: styles.mono,
});
