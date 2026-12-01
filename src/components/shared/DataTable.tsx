import { cn } from '@/app/components/ui/utils'
import { RowActionsMenu } from '@/components/shared/RowActionsMenu'
import { SKELETON_ROW_KEYS } from '@/lib/constants/table'
import type { RowAction, TableColumn } from '@/types/table'

interface DataTableProps<Row> {
  caption: string
  columns: readonly TableColumn<Row>[]
  rows: readonly Row[]
  getRowId: (row: Row) => string
  getRowLabel: (row: Row) => string
  getRowActions: (row: Row) => readonly RowAction[]
  isLoading?: boolean
  emptyMessage: string
}

const HEAD_CELL =
  'sticky top-0 z-10 bg-ink px-3 py-3.5 text-left text-[11px] font-semibold tracking-wider whitespace-nowrap text-ink-foreground/80 uppercase'
const BODY_CELL = 'border-b border-dashed border-border px-3 py-3 align-middle text-sm'

/** The default list view: sticky header, scrolling body and a three-dots action column. */
export function DataTable<Row>({
  caption,
  columns,
  rows,
  getRowId,
  getRowLabel,
  getRowActions,
  isLoading = false,
  emptyMessage
}: DataTableProps<Row>) {
  const columnCount = columns.length + 1

  return (
    <div
      role='region'
      aria-label={caption}
      aria-busy={isLoading}
      // A scrolling region must be focusable so keyboard users can scroll it.
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      className='max-h-[62dvh] overflow-auto rounded-3xl border border-border bg-card outline-none focus-visible:ring-4 focus-visible:ring-ring/40'>
      <table className='w-full border-separate border-spacing-0'>
        <caption className='sr-only'>{caption}</caption>
        <thead>
          <tr>
            {columns.map(column => (
              <th key={column.id} scope='col' className={cn(HEAD_CELL, column.className)}>
                {column.header}
              </th>
            ))}
            {/* The action column stays visible when the table scrolls sideways. */}
            <th scope='col' className={cn(HEAD_CELL, 'right-0 z-20 w-16 text-right')}>
              <span className='sr-only'>Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {isLoading &&
            SKELETON_ROW_KEYS.map(key => (
              <tr key={key}>
                <td colSpan={columnCount} className={BODY_CELL}>
                  <div className='h-9 animate-pulse rounded-md bg-muted' />
                </td>
              </tr>
            ))}
          {!isLoading && rows.length === 0 && (
            <tr>
              <td colSpan={columnCount} className='px-4 py-14 text-center text-muted-foreground'>
                {emptyMessage}
              </td>
            </tr>
          )}
          {!isLoading &&
            rows.map(row => (
              <tr key={getRowId(row)} className='group'>
                {columns.map(column => (
                  <td
                    key={column.id}
                    className={cn(BODY_CELL, 'group-hover:bg-muted/50', column.className)}>
                    {column.cell(row)}
                  </td>
                ))}
                <td className={cn(BODY_CELL, 'sticky right-0 bg-card text-right')}>
                  <RowActionsMenu
                    label={`Actions for ${getRowLabel(row)}`}
                    actions={getRowActions(row)}
                  />
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  )
}
