import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight } from 'lucide-react'

import { SelectInput } from '@/components/atoms'
import { PAGE_SIZE_OPTIONS } from '@/lib/constants/table'
import { getPageRange } from '@/lib/utils/getPageRange'

interface PaginationProps {
  page: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}

const SIZE_OPTIONS = PAGE_SIZE_OPTIONS.map(size => ({ value: String(size), label: String(size) }))

export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange
}: PaginationProps) {
  const { pageCount, first, last } = getPageRange(page, pageSize, total)
  const buttons = [
    { label: 'First page', icon: ChevronFirst, target: 1, isDisabled: page <= 1 },
    { label: 'Previous page', icon: ChevronLeft, target: page - 1, isDisabled: page <= 1 },
    { label: 'Next page', icon: ChevronRight, target: page + 1, isDisabled: page >= pageCount },
    { label: 'Last page', icon: ChevronLast, target: pageCount, isDisabled: page >= pageCount }
  ]

  return (
    <nav aria-label='Pages' className='flex flex-wrap items-center justify-between gap-3 text-sm'>
      <div className='flex items-center gap-2'>
        <label htmlFor='rows-per-page' className='text-sm! font-normal! text-muted-foreground'>
          Rows per page
        </label>
        <SelectInput
          id='rows-per-page'
          value={String(pageSize)}
          options={SIZE_OPTIONS}
          onChange={value => onPageSizeChange(Number(value))}
          className='h-9 w-20'
        />
      </div>
      <p aria-live='polite' className='text-muted-foreground tabular-nums'>
        {first}–{last} of {total}
      </p>
      <div className='flex items-center gap-1.5'>
        <span className='mr-2 text-muted-foreground tabular-nums'>
          Page {page} of {pageCount}
        </span>
        {buttons.map(({ label, icon: Icon, target, isDisabled }) => (
          <button
            key={label}
            type='button'
            aria-label={label}
            disabled={isDisabled}
            // A page past the end (after rows were removed) steps back to the last real page.
            onClick={() => onPageChange(Math.min(Math.max(target, 1), pageCount))}
            className='flex size-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-card outline-none hover:border-foreground/30 focus-visible:ring-4 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-40'>
            <Icon aria-hidden='true' className='size-4' />
          </button>
        ))}
      </div>
    </nav>
  )
}
