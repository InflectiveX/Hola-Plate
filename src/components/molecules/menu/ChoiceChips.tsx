import type { UseFormRegisterReturn } from 'react-hook-form'

interface ChoiceChipsProps {
  legend: string
  options: readonly string[]
  registration: UseFormRegisterReturn
}

/** Several checkboxes that fill one list field. */
export function ChoiceChips({ legend, options, registration }: ChoiceChipsProps) {
  return (
    <fieldset className='flex flex-col gap-2'>
      <legend className='mb-2 text-sm font-semibold'>{legend}</legend>
      <div className='flex flex-wrap gap-2'>
        {options.map(option => {
          const id = `${registration.name}-${option}`
          return (
            <label
              key={option}
              htmlFor={id}
              className='cursor-pointer rounded-full border border-border px-3 py-1.5 text-sm! font-medium! transition has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-4 has-focus-visible:ring-ring/40'>
              <input
                id={id}
                type='checkbox'
                value={option}
                ref={registration.ref}
                name={registration.name}
                onChange={registration.onChange}
                onBlur={registration.onBlur}
                className='sr-only'
              />
              {option}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
