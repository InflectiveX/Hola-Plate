import { Ellipsis } from 'lucide-react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/app/components/ui/dropdown-menu'
import type { RowAction } from '@/types/table'

interface RowActionsMenuProps {
  label: string
  actions: readonly RowAction[]
}

/** Three-dots menu for one table row. */
export function RowActionsMenu({ label, actions }: RowActionsMenuProps) {
  return (
    // Not modal, so an action can safely open a dialog.
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={label}
        className='inline-flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/40 data-[state=open]:bg-muted'>
        <Ellipsis aria-hidden='true' className='size-5' />
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='min-w-40 bg-card font-app'>
        {actions.map(action => (
          <DropdownMenuItem
            key={action.label}
            variant={action.isDestructive ? 'destructive' : 'default'}
            onSelect={action.onSelect}
            className='cursor-pointer px-3 py-2 focus:bg-muted focus:text-foreground'>
            {action.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
