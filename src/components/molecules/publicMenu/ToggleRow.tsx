import type { UseFormRegisterReturn } from 'react-hook-form'

interface ToggleRowProps {
  label: string
  registration: UseFormRegisterReturn
}

export function ToggleRow({ label, registration }: ToggleRowProps) {
  const id = `setting-${registration.name}`

  return (
    <label
      htmlFor={id}
      className='flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-border px-4 py-3 text-sm! font-medium!'>
      {label}
      <input
        id={id}
        type='checkbox'
        ref={registration.ref}
        name={registration.name}
        onChange={registration.onChange}
        onBlur={registration.onBlur}
        className='size-5 accent-primary'
      />
    </label>
  )
}
