import type { ReactNode } from 'react'

import { cn } from '@/app/components/ui/utils'

interface FilterChipProps {
  isActive: boolean
  onClick: () => void
  children: ReactNode
}

export function FilterChip({ isActive, onClick, children }: FilterChipProps) {
  return (
    <button
      type='button'
      aria-pressed={isActive}
      onClick={onClick}
      className={cn(
        'flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-sm! font-semibold whitespace-nowrap transition outline-none focus-visible:ring-4 focus-visible:ring-(--brand)/40 active:scale-95',
        isActive
          ? 'border-(--brand) bg-(--brand) text-white shadow-md'
          : 'border-stone-200 bg-white text-stone-700 hover:border-(--brand)/50'
      )}>
      {children}
    </button>
  )
}
