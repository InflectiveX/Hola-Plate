import type { ChangeEvent } from 'react'

import { cn } from '@/app/components/ui/utils'
import type { FilterOption } from '@/types/table'

interface SelectInputProps {
  id: string
  value: string
  options: readonly FilterOption[]
  onChange: (value: string) => void
  className?: string
}

export function SelectInput({ id, value, options, onChange, className }: SelectInputProps) {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => onChange(event.target.value)

  return (
    <select
      id={id}
      value={value}
      onChange={handleChange}
      className={cn(
        'h-10 w-full cursor-pointer rounded-lg border border-border bg-card px-3 text-sm text-foreground outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15',
        className
      )}>
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
