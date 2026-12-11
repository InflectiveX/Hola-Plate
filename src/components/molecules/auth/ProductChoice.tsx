import type { UseFormRegisterReturn } from 'react-hook-form'

interface ProductChoiceProps {
  value: string
  title: string
  description: string
  registration: UseFormRegisterReturn
}

export function ProductChoice({ value, title, description, registration }: ProductChoiceProps) {
  const id = `product-${value}`

  return (
    <label
      htmlFor={id}
      className='grid cursor-pointer grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-2xl border-2 border-border bg-card p-4 transition hover:border-foreground/30 has-checked:border-primary has-checked:bg-primary/5 has-focus-visible:ring-4 has-focus-visible:ring-ring/30'>
      <input
        id={id}
        type='radio'
        value={value}
        ref={registration.ref}
        name={registration.name}
        onChange={registration.onChange}
        onBlur={registration.onBlur}
        className='mt-1 size-4 accent-primary outline-none'
      />
      <span className='font-semibold text-foreground'>{title}</span>
      <span className='col-start-2 text-sm font-normal text-muted-foreground'>{description}</span>
    </label>
  )
}
