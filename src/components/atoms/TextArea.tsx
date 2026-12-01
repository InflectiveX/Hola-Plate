import { forwardRef, type TextareaHTMLAttributes } from 'react'

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { id, name, maxLength, placeholder, ...rest },
  ref
) {
  return (
    <textarea
      ref={ref}
      id={id}
      name={name}
      rows={3}
      maxLength={maxLength}
      placeholder={placeholder}
      onChange={rest.onChange}
      onBlur={rest.onBlur}
      aria-invalid={rest['aria-invalid']}
      aria-describedby={rest['aria-describedby']}
      className='w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-base text-foreground outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15 aria-invalid:border-destructive'
    />
  )
})
