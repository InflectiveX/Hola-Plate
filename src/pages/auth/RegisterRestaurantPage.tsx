import { TextLink } from '@/components/atoms'
import { AuthHeading } from '@/components/molecules/auth'
import { RegisterRestaurantForm } from '@/components/organisms/auth'
import { AuthLayout } from '@/layouts/AuthLayout'
import { ROUTES } from '@/lib/constants/routes'

export default function RegisterRestaurantPage() {
  return (
    <AuthLayout portal='staff'>
      <AuthHeading
        eyebrow='New restaurant'
        title='Join HoloPlate'
        subtitle='Three short steps, then our team reviews your details.'
      />
      <RegisterRestaurantForm />
      <p className='text-sm text-muted-foreground'>
        Already registered? <TextLink to={ROUTES.STAFF_LOGIN}>Sign in</TextLink>
      </p>
    </AuthLayout>
  )
}
