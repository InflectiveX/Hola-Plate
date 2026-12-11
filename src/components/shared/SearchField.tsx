import type { ChangeEvent } from 'react'

import { TextInput } from '@/components/atoms'
import { useDebouncedSearch } from '@/lib/hooks/useDebouncedSearch'

interface SearchFieldProps {
  id: string
  value: string
  placeholder?: string
  maxLength: number
  onSearch: (value: string) => void
}

/** The search box used by every list. Applies itself after a short pause. */
export function SearchField({ id, value, placeholder, maxLength, onSearch }: SearchFieldProps) {
  const { draft, setDraft } = useDebouncedSearch(value, onSearch)

  return (
    <TextInput
      id={id}
      type='search'
      value={draft}
      placeholder={placeholder}
      maxLength={maxLength}
      onChange={(event: ChangeEvent<HTMLInputElement>) => setDraft(event.target.value)}
      className='h-10 rounded-lg text-sm'
    />
  )
}
