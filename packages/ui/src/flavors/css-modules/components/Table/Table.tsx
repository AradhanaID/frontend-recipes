import { createContext, useContext } from "react";
import { cx } from "../../internal/cx";
import styles from "./table.module.css";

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

/* A module cannot style a child from its parent, so the header treatment
   travels by context to keep `<Table stickyHeader>` a single prop. */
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
    <table className={cx(styles.table, className)} {...rest}>
      {children}
    </table>
  );

  return (
    <TableContext.Provider value={{ stickyHeader }}>
      {scrollable ? (
        <div className={styles.scroll}>{table}</div>
      ) : (
        table
      )}
    </TableContext.Provider>
  );
}

function Head({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLTableSectionElement>): React.JSX.Element {
  return (
    <thead className={cx(styles.head, className)} {...rest}>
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
    <tbody className={cx(styles.body, className)} {...rest}>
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
      className={cx(styles.row, selected && styles.rowSelected, className)}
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
      className={cx(
        styles.cell,
        styles.cellHead,
        stickyHeader && styles.cellHeadSticky,
        numeric && styles.numeric,
        className,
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
      className={cx(styles.cell, numeric && styles.numeric, className)}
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
    <caption className={cx(styles.caption, className)} {...rest}>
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
