import { cx } from "../../internal/cx";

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

function TableRoot({
  stickyHeader = false,
  scrollable = false,
  className,
  children,
  ...rest
}: TableProps): React.JSX.Element {
  const table = (
    <table
      className={cx(
        "fr-table",
        stickyHeader && "fr-table--sticky",
        className,
      )}
      {...rest}
    >
      {children}
    </table>
  );

  if (!scrollable) return table;

  return <div className="fr-table__scroll">{table}</div>;
}

function Head({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLTableSectionElement>): React.JSX.Element {
  return (
    <thead className={cx("fr-table__head", className)} {...rest}>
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
    <tbody className={cx("fr-table__body", className)} {...rest}>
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
      className={cx("fr-table__row", selected && "fr-table__row--selected", className)}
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
  return (
    <th
      scope="col"
      className={cx(
        "fr-table__cell",
        "fr-table__cell--head",
        numeric && "fr-table__cell--numeric",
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
      className={cx(
        "fr-table__cell",
        numeric && "fr-table__cell--numeric",
        className,
      )}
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
    <caption className={cx("fr-table__caption", className)} {...rest}>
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
});
