import { TextLink } from '@/components/atoms'
import { ROUTES } from '@/lib/constants/routes'

export function PageErrorState() {
  return (
    <div
      role='alert'
      className='flex min-h-dvh flex-col items-center justify-center gap-3 px-6 text-center'>
      <h1>This page did not load</h1>
      <p className='text-muted-foreground'>Refresh the page to try again.</p>
      <TextLink to={ROUTES.HOME}>Go to the home page</TextLink>
    </div>
  )
}
