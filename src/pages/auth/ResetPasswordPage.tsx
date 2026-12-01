import { AuthHeading } from '@/components/molecules/auth'
import { ResetPasswordForm } from '@/components/organisms/auth'
import { AuthLayout } from '@/layouts/AuthLayout'

export default function ResetPasswordPage() {
  return (
    <AuthLayout portal='customer'>
      <AuthHeading
        eyebrow='Account help'
        title='Choose a new password'
        subtitle='This signs you out everywhere else.'
      />
      <ResetPasswordForm />
    </AuthLayout>
  )
}
