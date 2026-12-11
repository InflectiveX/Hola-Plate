import type { ReactNode } from 'react'

import { SKELETON_ROW_KEYS } from '@/lib/constants/table'

interface CardGridProps<Row> {
  label: string
  rows: readonly Row[]
  getRowId: (row: Row) => string
  renderCard: (row: Row) => ReactNode
  isLoading?: boolean
  emptyMessage: string
}

/** One card per row on phones, two on tablets, three on desktop. */
const GRID = 'grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'

export function CardGrid<Row>({
  label,
  rows,
  getRowId,
  renderCard,
  isLoading = false,
  emptyMessage
}: CardGridProps<Row>) {
  if (isLoading) {
    return (
      <div role='status' aria-label={`Loading ${label}`} className={GRID}>
        {SKELETON_ROW_KEYS.slice(0, 3).map(key => (
          <div key={key} className='h-80 animate-pulse rounded-3xl bg-muted' />
        ))}
      </div>
    )
  }
  if (rows.length === 0) {
    return (
      <p className='rounded-3xl border border-border bg-card px-4 py-14 text-center text-muted-foreground'>
        {emptyMessage}
      </p>
    )
  }

  return (
    <ul aria-label={label} className={GRID}>
      {rows.map(row => (
        <li key={getRowId(row)} className='flex min-w-0'>
          {renderCard(row)}
        </li>
      ))}
    </ul>
  )
}
