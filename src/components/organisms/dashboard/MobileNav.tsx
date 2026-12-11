import { useState } from 'react'
import { Menu } from 'lucide-react'

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger
} from '@/app/components/ui/sheet'
import { SidebarContent } from '@/components/organisms/dashboard/SidebarContent'

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        aria-label='Open menu'
        className='flex size-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-card outline-none focus-visible:ring-4 focus-visible:ring-ring/40 lg:hidden'>
        <Menu aria-hidden='true' className='size-5' />
      </SheetTrigger>
      <SheetContent
        side='left'
        className='w-72 gap-0 border-0 bg-ink p-0 font-app text-ink-foreground'>
        <SheetTitle className='sr-only'>Menu</SheetTitle>
        <SheetDescription className='sr-only'>Pages and your account</SheetDescription>
        <SidebarContent onNavigate={() => setIsOpen(false)} />
      </SheetContent>
    </Sheet>
  )
}
