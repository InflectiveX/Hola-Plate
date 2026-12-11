import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/app/components/ui/utils'
import { MobileNav, SidebarContent } from '@/components/organisms/dashboard'
import { useStoredChoice } from '@/lib/hooks/useStoredChoice'

interface DashboardLayoutProps {
  title: string
  subtitle: string
  children: ReactNode
}

const SIDEBAR_STATES = ['open', 'collapsed'] as const

export function DashboardLayout({ title, subtitle, children }: DashboardLayoutProps) {
  const [sidebar, setSidebar] = useStoredChoice('holoplate:sidebar', SIDEBAR_STATES)
  const isCollapsed = sidebar === 'collapsed'
  const ToggleIcon = isCollapsed ? PanelLeftOpen : PanelLeftClose

  return (
    <div className='flex min-h-dvh bg-background font-app'>
      <aside
        className={cn(
          'sticky top-0 hidden h-dvh shrink-0 transition-[width] duration-300 lg:block',
          isCollapsed ? 'w-22' : 'w-64'
        )}>
        <SidebarContent isCollapsed={isCollapsed} />
      </aside>
      <div className='flex min-w-0 flex-1 flex-col'>
        {/* No bar or border: the sidebar's active tab runs straight into this canvas. */}
        <header className='flex items-center gap-4 px-4 pt-6 pb-2 sm:px-8'>
          <MobileNav />
          <button
            type='button'
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setSidebar(isCollapsed ? 'open' : 'collapsed')}
            className='hidden size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-xs outline-none hover:text-primary focus-visible:ring-4 focus-visible:ring-ring/40 lg:flex'>
            <ToggleIcon aria-hidden='true' className='size-5' />
          </button>
          <div className='flex min-w-0 flex-col'>
            <h1 className='text-3xl! leading-tight! font-extrabold! tracking-tight'>{title}</h1>
            <p className='text-sm text-muted-foreground'>{subtitle}</p>
          </div>
        </header>
        <main className='flex w-full max-w-[1500px] flex-col gap-5 p-4 sm:px-8 sm:py-5'>
          {children}
        </main>
      </div>
    </div>
  )
}
