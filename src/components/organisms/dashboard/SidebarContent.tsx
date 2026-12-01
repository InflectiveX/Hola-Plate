import { Link, NavLink } from 'react-router'
import { useQuery } from '@tanstack/react-query'

import { HoloPlateLogo } from '@/app/components/landing/atoms/HoloPlateLogo'
import { cn } from '@/app/components/ui/utils'
import { SessionActions } from '@/components/organisms/dashboard/SessionActions'
import { useSession } from '@/lib/auth/sessionQuery'
import { NAV_LINKS } from '@/lib/constants/navigation'
import { ROUTES } from '@/lib/constants/routes'
import { menuAccessQuery } from '@/lib/menu/menuQueries'

interface SidebarContentProps {
  isCollapsed?: boolean
  onNavigate?: () => void
}

export function SidebarContent({ isCollapsed = false, onNavigate }: SidebarContentProps) {
  const { data: user } = useSession()
  const { data: access } = useQuery({ ...menuAccessQuery, enabled: Boolean(user?.restaurantId) })
  const links = (user ? NAV_LINKS[user.role] : []).filter(
    link => !link.needsTables || access?.hasTableService
  )

  return (
    <div className='flex h-full flex-col bg-linear-to-b from-ink via-ink to-paprika-deep text-ink-foreground'>
      <div className={cn('flex h-24 items-center px-6', isCollapsed && 'justify-center px-0')}>
        <Link
          to={ROUTES.HOME}
          aria-label='HoloPlate home'
          className='rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent'>
          {isCollapsed ? (
            <span className='flex size-11 items-center justify-center rounded-full bg-white'>
              <HoloPlateLogo size={32} variant='mark' />
            </span>
          ) : (
            <HoloPlateLogo size={40} tone='light' />
          )}
        </Link>
      </div>
      <nav aria-label='Main' className='flex-1 overflow-y-auto py-6 pl-4'>
        <ul className='flex flex-col gap-3'>
          {links.map(({ label, path, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                end
                onClick={onNavigate}
                title={isCollapsed ? label : undefined}
                className={({ isActive }) =>
                  cn(
                    'group relative flex h-14 items-center gap-3 rounded-l-full pl-2 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset',
                    isActive
                      ? 'nav-flow bg-background text-foreground'
                      : 'mr-4 rounded-r-full text-ink-foreground/65 hover:bg-white/8 hover:text-ink-foreground'
                  )
                }>
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-12 motion-reduce:group-hover:rotate-0',
                        isActive
                          ? 'bg-linear-to-br from-paprika-hot to-paprika-deep text-primary-foreground shadow-md'
                          : 'bg-white/8'
                      )}>
                      <Icon aria-hidden='true' className='size-5' />
                    </span>
                    <span className={cn(isCollapsed && 'sr-only')}>{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <SessionActions isCollapsed={isCollapsed} />
    </div>
  )
}
