import { useState } from 'react'
import { ChevronDown, RotateCcw, SlidersHorizontal } from 'lucide-react'

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from '@/app/components/ui/collapsible'
import { cn } from '@/app/components/ui/utils'
import { SelectInput } from '@/components/atoms'
import { SearchField } from '@/components/shared/SearchField'
import type { FilterField, FilterValues } from '@/types/table'

interface FilterPanelProps {
  fields: readonly FilterField[]
  values: FilterValues
  /** How many filters differ from their defaults. */
  activeCount: number
  onChange: (key: string, value: string) => void
  onReset: () => void
}

/** The shared expand and collapse filter used above every list. Changes apply at once. */
export function FilterPanel({ fields, values, activeCount, onChange, onReset }: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false)
  // Remounting the fields drops any search still waiting to be applied.
  const [resetCount, setResetCount] = useState(0)

  const handleReset = () => {
    setResetCount(current => current + 1)
    onReset()
  }

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className='rounded-3xl border border-border bg-card shadow-xs'>
      <div className='flex items-center gap-2 pr-3'>
        <CollapsibleTrigger className='flex flex-1 cursor-pointer items-center gap-2 rounded-3xl px-5 py-3 text-sm! font-semibold outline-none focus-visible:ring-4 focus-visible:ring-ring/40'>
          <SlidersHorizontal aria-hidden='true' className='size-4 text-primary' />
          Filters
          {activeCount > 0 && (
            <span className='rounded-full bg-primary px-2 text-xs text-primary-foreground'>
              {activeCount}
              <span className='sr-only'> active</span>
            </span>
          )}
          <ChevronDown
            aria-hidden='true'
            className={cn('ml-auto size-4 transition-transform', isOpen && 'rotate-180')}
          />
        </CollapsibleTrigger>
        {activeCount > 0 && (
          <button
            type='button'
            onClick={handleReset}
            className='flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm! text-primary outline-none hover:bg-primary/10 focus-visible:ring-4 focus-visible:ring-ring/40'>
            <RotateCcw aria-hidden='true' className='size-3.5' />
            Reset
          </button>
        )}
      </div>
      <CollapsibleContent>
        <div
          key={resetCount}
          className='grid gap-4 border-t border-border p-4 sm:grid-cols-2 lg:grid-cols-3'>
          {fields.map(field => (
            <div key={field.key} className='flex min-w-0 flex-col gap-1.5'>
              <label htmlFor={`filter-${field.key}`} className='text-sm! font-semibold'>
                {field.label}
              </label>
              {field.type === 'select' ? (
                <SelectInput
                  id={`filter-${field.key}`}
                  value={values[field.key] ?? ''}
                  options={field.options}
                  onChange={value => onChange(field.key, value)}
                />
              ) : (
                <SearchField
                  id={`filter-${field.key}`}
                  value={values[field.key] ?? ''}
                  placeholder={field.placeholder}
                  maxLength={field.maxLength}
                  onSearch={value => onChange(field.key, value)}
                />
              )}
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
