import type { ReactNode } from 'react'

export interface TableColumn<Row> {
  id: string
  header: string
  cell: (row: Row) => ReactNode
  className?: string
}

export interface RowAction {
  label: string
  onSelect: () => void
  isDestructive?: boolean
}

export interface FilterOption {
  value: string
  label: string
}

export type FilterField =
  | { type: 'search'; key: string; label: string; placeholder?: string; maxLength: number }
  | { type: 'select'; key: string; label: string; options: readonly FilterOption[] }

export type FilterValues = Record<string, string>

export type ViewMode = 'table' | 'cards'
