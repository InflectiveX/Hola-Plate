import { useQuery } from '@tanstack/react-query'
import { ExternalLink } from 'lucide-react'
import type { ChangeEvent } from 'react'

import { FIELD_LIMITS, type PublicMenuSettings } from '@hola/shared'

import { ActionButton, SelectInput, TextLink } from '@/components/atoms'
import { FormField } from '@/components/molecules/auth'
import { ToggleRow } from '@/components/molecules/publicMenu'
import { PublicMenuView } from '@/components/organisms/publicMenu/PublicMenuView'
import { FONT_OPTIONS, LAYOUT_OPTIONS } from '@/lib/constants/publicMenu'
import { usePublicSettingsForm } from '@/lib/hooks/usePublicSettingsForm'
import { menuPath } from '@/lib/publicMenu/paths'
import { publicMenuQuery } from '@/lib/publicMenu/publicMenuQueries'

interface PublicSettingsFormProps {
  settings: PublicMenuSettings
}

const ignoreDish = () => undefined

export function PublicSettingsForm({ settings }: PublicSettingsFormProps) {
  const { register, errors, draft, setField, handleSave, isSaving } =
    usePublicSettingsForm(settings)
  // The saved menu supplies the dishes; the unsaved form supplies the look.
  const { data } = useQuery(publicMenuQuery(settings.slug))
  const preview = data?.menu && { ...data.menu, settings: draft, isAvailable: draft.isPublic }

  return (
    <div className='grid gap-6 xl:grid-cols-[1fr_390px]'>
      <form
        noValidate
        onSubmit={handleSave}
        className='flex flex-col gap-4 rounded-3xl border border-border bg-card p-5'>
        <FormField
          id='menu-slug'
          label='Menu address (/menu/…)'
          maxLength={FIELD_LIMITS.NAME}
          registration={register('slug')}
          error={errors.slug?.message}
        />
        <TextLink to={menuPath(settings.slug)} className='flex items-center gap-1.5 text-sm'>
          Open the live menu
          <ExternalLink aria-hidden='true' className='size-4' />
        </TextLink>
        <FormField
          id='menu-tagline'
          label='Tagline'
          maxLength={FIELD_LIMITS.DESCRIPTION}
          registration={register('tagline')}
          error={errors.tagline?.message}
        />
        <div className='grid gap-4 sm:grid-cols-3'>
          <div className='flex flex-col gap-1.5'>
            <label htmlFor='menu-color' className='text-sm! font-semibold'>
              Brand colour
            </label>
            <input
              id='menu-color'
              type='color'
              value={draft.brandColor}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                setField('brandColor', event.target.value.toUpperCase())
              }
              className='h-10 w-full cursor-pointer rounded-lg border border-border bg-card p-1'
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label htmlFor='menu-font' className='text-sm! font-semibold'>
              Font
            </label>
            <SelectInput
              id='menu-font'
              value={draft.font}
              options={FONT_OPTIONS}
              onChange={value => setField('font', value as PublicMenuSettings['font'])}
            />
          </div>
          <div className='flex flex-col gap-1.5'>
            <label htmlFor='menu-layout' className='text-sm! font-semibold'>
              Layout
            </label>
            <SelectInput
              id='menu-layout'
              value={draft.layout}
              options={LAYOUT_OPTIONS}
              onChange={value => setField('layout', value as PublicMenuSettings['layout'])}
            />
          </div>
        </div>
        {errors.brandColor && (
          <p role='alert' className='text-sm text-destructive'>
            {errors.brandColor.message}
          </p>
        )}
        <div className='grid gap-3 sm:grid-cols-2'>
          <ToggleRow label='Show calories' registration={register('showCalories')} />
          <ToggleRow label='Show allergens' registration={register('showAllergens')} />
          <ToggleRow label='Show prep time' registration={register('showPrepTime')} />
          <ToggleRow label='Menu is online' registration={register('isPublic')} />
        </div>
        <ActionButton type='submit' isLoading={isSaving}>
          Save public menu
        </ActionButton>
      </form>
      <section aria-label='Preview' className='flex flex-col gap-2'>
        <h2 className='text-sm! font-semibold text-muted-foreground'>Phone preview</h2>
        <div className='h-[640px] overflow-y-auto rounded-[2rem] border-8 border-ink bg-white'>
          {preview && <PublicMenuView menu={preview} onOpenDish={ignoreDish} />}
        </div>
      </section>
    </div>
  )
}
