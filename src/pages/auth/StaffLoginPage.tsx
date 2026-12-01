import { TextLink } from '@/components/atoms'
import { AuthHeading } from '@/components/molecules/auth'
import { SignInForm } from '@/components/organisms/auth'
import { AuthLayout } from '@/layouts/AuthLayout'
import { PORTALS } from '@/lib/constants/portals'
import { ROUTES } from '@/lib/constants/routes'

const { label, title, subtitle } = PORTALS.staff

export default function StaffLoginPage() {
  return (
    <AuthLayout portal='staff'>
      <AuthHeading eyebrow={label} title={title} subtitle={subtitle} />
      <SignInForm portal='staff' />
      <p className='text-sm text-muted-foreground'>
        New to HoloPlate? <TextLink to={ROUTES.REGISTER}>Register your restaurant</TextLink>
      </p>
    </AuthLayout>
  )
}
