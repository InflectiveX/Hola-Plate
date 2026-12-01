import { LayoutGrid, Table2 } from 'lucide-react'

import { cn } from '@/app/components/ui/utils'
import type { ViewMode } from '@/types/table'

interface ViewToggleProps {
  view: ViewMode
  onChange: (view: ViewMode) => void
}

const OPTIONS = [
  { value: 'table', label: 'Table view', icon: Table2 },
  { value: 'cards', label: 'Card view', icon: LayoutGrid }
] as const

export function ViewToggle({ view, onChange }: ViewToggleProps) {
  return (
    <div
      role='group'
      aria-label='View'
      className='flex rounded-full border border-border bg-card p-1 shadow-xs'>
      {OPTIONS.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type='button'
          aria-label={label}
          aria-pressed={view === value}
          onClick={() => onChange(value)}
          className={cn(
            'flex size-9 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-4 focus-visible:ring-ring/40',
            view === value
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:bg-muted'
          )}>
          <Icon aria-hidden='true' className='size-4' />
        </button>
      ))}
    </div>
  )
}
