import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import type { UseFormRegisterReturn } from 'react-hook-form'

import { FIELD_LIMITS } from '@hola/shared'

import { FormField } from '@/components/molecules/auth/FormField'

interface PasswordFieldProps {
  id: string
  label: string
  registration: UseFormRegisterReturn
  autoComplete: 'current-password' | 'new-password'
  error?: string
}

export function PasswordField({
  id,
  label,
  registration,
  autoComplete,
  error
}: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false)
  const Icon = isVisible ? EyeOff : Eye

  const handleToggle = () => setIsVisible(current => !current)

  return (
    <FormField
      id={id}
      label={label}
      registration={registration}
      type={isVisible ? 'text' : 'password'}
      autoComplete={autoComplete}
      maxLength={FIELD_LIMITS.PASSWORD_MAX}
      error={error}
      trailing={
        <button
          type='button'
          onClick={handleToggle}
          aria-label={isVisible ? `Hide ${label}` : `Show ${label}`}
          aria-pressed={isVisible}
          className='flex size-10 cursor-pointer items-center justify-center rounded-lg text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring'>
          <Icon aria-hidden='true' className='size-4' />
        </button>
      }
    />
  )
}
