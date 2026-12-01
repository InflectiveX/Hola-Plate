import { type ChangeEvent, type FormEvent, useState } from 'react'
import { Trash2 } from 'lucide-react'

import { type CategoryDto, FIELD_LIMITS } from '@hola/shared'

import { ActionButton, TextInput } from '@/components/atoms'

interface CategoryRowProps {
  category: CategoryDto
  onRename: (name: string) => void
  onDelete: () => void
}

export function CategoryRow({ category, onRename, onDelete }: CategoryRowProps) {
  const [name, setName] = useState(category.name)
  const isChanged = name.trim() !== '' && name.trim() !== category.name
  const inputId = `category-${category.id}`

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isChanged) onRename(name.trim())
  }

  return (
    <li>
      <form onSubmit={handleSubmit} className='flex items-center gap-2'>
        <label htmlFor={inputId} className='sr-only'>
          Rename {category.name}
        </label>
        <TextInput
          id={inputId}
          value={name}
          maxLength={FIELD_LIMITS.NAME}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setName(event.target.value)}
          className='h-10 flex-1 rounded-lg text-sm'
        />
        <span className='w-20 text-right text-xs text-muted-foreground tabular-nums'>
          {category.itemCount} {category.itemCount === 1 ? 'dish' : 'dishes'}
        </span>
        {isChanged && (
          <ActionButton type='submit' className='h-10 w-24'>
            Save
          </ActionButton>
        )}
        <button
          type='button'
          aria-label={`Delete ${category.name}`}
          onClick={onDelete}
          className='flex size-10 cursor-pointer items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-destructive/10 hover:text-destructive focus-visible:ring-4 focus-visible:ring-ring/40'>
          <Trash2 aria-hidden='true' className='size-4' />
        </button>
      </form>
    </li>
  )
}
