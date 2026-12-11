import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'

import { TextInput } from '@/components/atoms'
import { FADE_UP } from '@/lib/constants/motion'

interface FormFieldProps {
  id: string
  label: string
  registration: UseFormRegisterReturn
  type?: string
  placeholder?: string
  autoComplete?: string
  maxLength?: number
  error?: string
  trailing?: ReactNode
}

export function FormField({
  id,
  label,
  registration,
  type,
  placeholder,
  autoComplete,
  maxLength,
  error,
  trailing
}: FormFieldProps) {
  const errorId = `${id}-error`

  return (
    <motion.div variants={FADE_UP} className='flex flex-col gap-1.5'>
      <label htmlFor={id} className='text-sm font-semibold text-foreground'>
        {label}
      </label>
      <div className='relative'>
        <TextInput
          id={id}
          ref={registration.ref}
          name={registration.name}
          onChange={registration.onChange}
          onBlur={registration.onBlur}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={trailing ? 'pr-12' : undefined}
        />
        {trailing && <div className='absolute inset-y-0 right-1 flex items-center'>{trailing}</div>}
      </div>
      {error && (
        <p id={errorId} role='alert' className='text-sm text-destructive'>
          {error}
        </p>
      )}
    </motion.div>
  )
}
