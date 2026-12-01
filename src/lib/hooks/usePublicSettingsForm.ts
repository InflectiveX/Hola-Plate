import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'

import { type PublicMenuSettings, publicMenuSettingsSchema } from '@hola/shared'

import { useSavePublicSettings } from '@/lib/publicMenu/publicMenuQueries'

export function usePublicSettingsForm(settings: PublicMenuSettings) {
  const form = useForm<PublicMenuSettings>({
    resolver: zodResolver(publicMenuSettingsSchema),
    defaultValues: settings,
    mode: 'onChange'
  })
  const save = useSavePublicSettings()
  // The preview follows the form as it changes.
  const draft = useWatch({ control: form.control }) as PublicMenuSettings

  const handleSave = form.handleSubmit(values => save.mutate(values))

  return {
    register: form.register,
    errors: form.formState.errors,
    draft,
    setField: <Key extends 'font' | 'layout' | 'brandColor'>(
      key: Key,
      value: PublicMenuSettings[Key]
    ) => form.setValue(key, value as never, { shouldValidate: true }),
    handleSave,
    isSaving: save.isPending
  }
}
