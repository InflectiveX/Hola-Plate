import { forwardRef, type InputHTMLAttributes } from 'react'

import { cn } from '@/app/components/ui/utils'

type TextInputProps = InputHTMLAttributes<HTMLInputElement>

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { className, type = 'text', id, name, value, placeholder, autoComplete, maxLength, ...rest },
  ref
) {
  return (
    <input
      ref={ref}
      id={id}
      name={name}
      type={type}
      value={value}
      placeholder={placeholder}
      autoComplete={autoComplete}
      maxLength={maxLength}
      onChange={rest.onChange}
      onBlur={rest.onBlur}
      aria-invalid={rest['aria-invalid']}
      aria-describedby={rest['aria-describedby']}
      className={cn(
        'h-12 w-full rounded-xl [&::-ms-reveal]:hidden border border-border bg-card px-4 text-base text-foreground shadow-xs transition outline-none placeholder:text-muted-foreground/60 hover:border-foreground/30 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/10',
        className
      )}
    />
  )
})
