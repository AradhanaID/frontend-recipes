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

/* Cell rules are set on the cell, not the row, so border-collapse can join
   adjacent rules into the single 1px line the design calls for. */
const CELL = "border-b border-rule-soft p-3 align-middle text-ink leading-[1.4]";

/* Tailwind cannot style a child from a parent prop, so the root's data
   attribute is the hook that makes `stickyHeader` reach a header cell. */
const HEAD_CELL = [
  CELL,
  "bg-sunken",
  "border-b-rule",
  "text-micro font-semibold tracking-micro uppercase text-muted",
  "whitespace-nowrap",
  "in-data-[sticky-header=true]:sticky in-data-[sticky-header=true]:top-0 in-data-[sticky-header=true]:z-10",
].join(" ");

const NUMERIC = "text-right tabular-nums [font-feature-settings:'tnum'_1]";

function TableRoot({
  stickyHeader = false,
  scrollable = false,
  className,
  children,
  ...rest
}: TableProps): React.JSX.Element {
  const table = (
    <table
      data-sticky-header={stickyHeader || undefined}
      className={cx(
        "w-full border-collapse text-left text-small",
        // The last row has no bottom rule: the frame supplies the edge.
        "[&_tbody_tr:last-child>*]:border-b-0",
        className,
      )}
      {...rest}
    >
      {children}
    </table>
  );

  if (!scrollable) return table;

  return (
    <div className="w-full overflow-x-auto rounded-none border border-rule bg-surface">
      {table}
    </div>
  );
}

function Head({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLTableSectionElement>): React.JSX.Element {
  return (
    <thead className={className} {...rest}>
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
    <tbody className={className} {...rest}>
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
      className={cx(
        "transition-colors duration-(--fr-duration-fast) ease-fr",
        "hover:bg-sunken",
        selected && "bg-accent-soft hover:bg-accent-soft",
        className,
      )}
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
      className={cx(HEAD_CELL, numeric && NUMERIC, className)}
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
    <td className={cx(CELL, numeric && NUMERIC, className)} {...rest}>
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
    <caption
      className={cx(
        "caption-bottom border-t border-rule-soft px-3 py-2 text-left text-micro text-subtle",
        className,
      )}
      {...rest}
    >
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
  mono: "font-mono text-micro tracking-[0.01em]",
});
