import { LoaderCircle, LogOut } from 'lucide-react'

import { cn } from '@/app/components/ui/utils'
import { PlateAvatar } from '@/components/atoms'
import { ROLE_INFO } from '@/lib/auth/roleRoutes'
import { useSession } from '@/lib/auth/sessionQuery'
import { useSignOut } from '@/lib/auth/useAuthMutations'
import { getInitials } from '@/lib/utils/getInitials'

interface SessionActionsProps {
  isCollapsed: boolean
}

/** Who is signed in, as a place card at the foot of the sidebar. */
export function SessionActions({ isCollapsed }: SessionActionsProps) {
  const { data: user } = useSession()
  const signOut = useSignOut()
  const Icon = signOut.isPending ? LoaderCircle : LogOut

  if (!user) return null

  return (
    <div
      className={cn(
        'm-3 flex items-center gap-3 rounded-3xl border border-white/12 bg-white/8 p-3',
        isCollapsed && 'flex-col rounded-full px-0'
      )}>
      <PlateAvatar initials={getInitials(user.name)} className='ring-white/20' />
      <div className={cn('flex min-w-0 flex-1 flex-col', isCollapsed && 'sr-only')}>
        <span className='truncate text-sm font-bold'>{user.name}</span>
        <span className='text-xs text-accent'>{ROLE_INFO[user.role].label}</span>
      </div>
      <button
        type='button'
        aria-label='Sign out'
        title='Sign out'
        disabled={signOut.isPending}
        onClick={() => signOut.mutate()}
        className='flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-foreground/70 outline-none hover:bg-white/12 hover:text-ink-foreground focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-wait'>
        <Icon aria-hidden='true' className={cn('size-5', signOut.isPending && 'animate-spin')} />
      </button>
    </div>
  )
}
