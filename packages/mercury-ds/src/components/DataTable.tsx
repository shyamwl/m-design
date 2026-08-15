import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

/**
 * `default` = 49px transaction rows · `comfortable` = 65px entity rows with wide
 * gutters · `compact` = 58px rows under a 12px header with hairline rules.
 */
export type TableDensity = 'compact' | 'default' | 'comfortable';

export interface Column<Row> {
  /** Stable key — also the default cell accessor when `render` is absent. */
  key: string;
  header: ReactNode;
  /** Cell renderer. Falls back to `row[key]`. */
  render?: (row: Row, index: number) => ReactNode;
  /** Right-align the column — use it for amounts. */
  align?: 'left' | 'right';
  width?: string | number;
}

export interface DataTableProps<Row = Record<string, unknown>> {
  columns: Array<Column<Row>>;
  rows: Row[];
  density?: TableDensity;
  /** Stable row key. Falls back to the row index. */
  rowKey?: (row: Row, index: number) => string;
  onRowClick?: (row: Row, index: number) => void;
  /** Rendered instead of the body when `rows` is empty. */
  empty?: ReactNode;
  className?: string;
}

/**
 * Mercury's table in all three measured densities. Pick the one that matches
 * the content: `default` for transaction lists, `comfortable` for lists of
 * entities (accounts, properties), `compact` for dense card/inventory grids.
 *
 * Amount columns should render `<Money>` and set `align: 'right'`.
 *
 * @example
 * <DataTable
 *   density="default"
 *   columns={[
 *     { key: 'guest', header: 'Guest' },
 *     { key: 'total', header: 'Total', align: 'right', render: (r) => <Money cents={r.total} /> },
 *   ]}
 *   rows={folios}
 * />
 */
export function DataTable<Row extends Record<string, unknown>>({
  columns,
  rows,
  density = 'default',
  rowKey,
  onRowClick,
  empty,
  className,
}: DataTableProps<Row>) {
  return (
    <div className="mds-table-wrap">
      <table className={cx('mds-table', `mds-table--${density}`, className)}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width, textAlign: col.align === 'right' ? 'right' : undefined }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && empty ? (
            <tr>
              <td colSpan={columns.length}>{empty}</td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr
                key={rowKey ? rowKey(row, i) : i}
                onClick={onRowClick ? () => onRowClick(row, i) : undefined}
                style={onRowClick ? { cursor: 'pointer' } : undefined}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cx(col.align === 'right' && 'mds-table__cell--right')}
                  >
                    {col.render ? col.render(row, i) : (row[col.key] as ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
