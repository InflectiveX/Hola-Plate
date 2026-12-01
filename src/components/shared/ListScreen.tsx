import type { ReactNode } from 'react'

import { DEFAULT_PAGE_SIZE } from '@hola/shared'

import { CardGrid } from '@/components/shared/CardGrid'
import { DataTable } from '@/components/shared/DataTable'
import { FilterPanel } from '@/components/shared/FilterPanel'
import { Pagination } from '@/components/shared/Pagination'
import { RowActionsMenu } from '@/components/shared/RowActionsMenu'
import { ViewToggle } from '@/components/shared/ViewToggle'
import { useStoredChoice } from '@/lib/hooks/useStoredChoice'
import type { FilterField, ListControls, RowAction, TableColumn, ViewMode } from '@/types/table'

interface ListScreenProps<Row> {
  /** Names the list, and its remembered table or card choice. */
  label: string
  controls: ListControls
  fields: readonly FilterField[]
  columns: readonly TableColumn<Row>[]
  rows: readonly Row[]
  total: number
  getRowId: (row: Row) => string
  getRowLabel: (row: Row) => string
  getRowActions: (row: Row) => readonly RowAction[]
  renderCard: (row: Row, menu: ReactNode) => ReactNode
  isLoading: boolean
  emptyMessage: string
}

const VIEWS: readonly ViewMode[] = ['table', 'cards']

/** The standard list: filters, table or cards, and pagination. */
export function ListScreen<Row>({
  label,
  controls,
  fields,
  columns,
  rows,
  total,
  getRowId,
  getRowLabel,
  getRowActions,
  renderCard,
  isLoading,
  emptyMessage
}: ListScreenProps<Row>) {
  const [view, setView] = useStoredChoice(`holoplate:view:${label}`, VIEWS)

  const renderWithMenu = (row: Row) =>
    renderCard(
      row,
      <RowActionsMenu label={`Actions for ${getRowLabel(row)}`} actions={getRowActions(row)} />
    )

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex items-start gap-3'>
        <div className='min-w-0 flex-1'>
          <FilterPanel
            fields={fields}
            values={controls.values}
            activeCount={controls.activeCount}
            onChange={controls.changeFilter}
            onReset={controls.resetFilters}
          />
        </div>
        <ViewToggle view={view} onChange={setView} />
      </div>
      {view === 'table' ? (
        <DataTable
          caption={label}
          columns={columns}
          rows={rows}
          getRowId={getRowId}
          getRowLabel={getRowLabel}
          getRowActions={getRowActions}
          isLoading={isLoading}
          emptyMessage={emptyMessage}
        />
      ) : (
        <CardGrid
          label={label}
          rows={rows}
          getRowId={getRowId}
          renderCard={renderWithMenu}
          isLoading={isLoading}
          emptyMessage={emptyMessage}
        />
      )}
      <Pagination
        page={controls.filters.page ?? 1}
        pageSize={controls.filters.pageSize ?? DEFAULT_PAGE_SIZE}
        total={total}
        onPageChange={controls.setPage}
        onPageSizeChange={controls.setPageSize}
      />
    </div>
  )
}
