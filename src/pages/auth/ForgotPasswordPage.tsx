import { AuthHeading } from '@/components/molecules/auth'
import { ForgotPasswordForm } from '@/components/organisms/auth'
import { AuthLayout } from '@/layouts/AuthLayout'

export default function ForgotPasswordPage() {
  return (
    <AuthLayout portal='customer'>
      <AuthHeading
        eyebrow='Account help'
        title='Reset your password'
        subtitle='We will email you a link to choose a new one.'
      />
      <ForgotPasswordForm />
    </AuthLayout>
  )
}
