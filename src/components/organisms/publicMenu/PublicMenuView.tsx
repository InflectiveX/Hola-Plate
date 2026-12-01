import { type CSSProperties, useState } from 'react'

import { DIETARY_TAGS, FIELD_LIMITS, type PublicMenuDto } from '@hola/shared'

import { cn } from '@/app/components/ui/utils'
import { DishTile, MenuHero } from '@/components/molecules/publicMenu'
import { SearchField } from '@/components/shared'
import { MENU_FONT_INFO, MENU_LAYOUT_INFO } from '@/lib/constants/publicMenu'
import { filterSections } from '@/lib/publicMenu/filterSections'

interface PublicMenuViewProps {
  menu: PublicMenuDto
  onOpenDish: (slug: string) => void
}

/** The menu a diner sees. Also used for the owner's preview. */
export function PublicMenuView({ menu, onOpenDish }: PublicMenuViewProps) {
  const { settings } = menu
  const [search, setSearch] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const sections = filterSections(menu.sections, search, tags)
  const brand = { '--brand': settings.brandColor } as CSSProperties

  const toggleTag = (tag: string) =>
    setTags(current =>
      current.includes(tag) ? current.filter(item => item !== tag) : [...current, tag]
    )

  return (
    <div style={brand} className='min-h-full bg-stone-50 font-app text-stone-900'>
      <MenuHero menu={menu} />
      {!menu.isAvailable && (
        <p className='px-6 py-16 text-center text-stone-600'>
          This menu is temporarily unavailable.
        </p>
      )}
      {menu.isAvailable && menu.sections.length === 0 && (
        <p className='px-6 py-16 text-center text-stone-600'>Menu coming soon.</p>
      )}
      {menu.sections.length > 0 && (
        <div className='mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6'>
          <div className='flex flex-col gap-3'>
            <label htmlFor='menu-search' className='sr-only'>
              Search dishes
            </label>
            <SearchField
              id='menu-search'
              value={search}
              placeholder='Search dishes'
              maxLength={FIELD_LIMITS.NAME}
              onSearch={setSearch}
            />
            <div role='group' aria-label='Dietary filters' className='flex flex-wrap gap-2'>
              {DIETARY_TAGS.map(tag => (
                <button
                  key={tag}
                  type='button'
                  aria-pressed={tags.includes(tag)}
                  onClick={() => toggleTag(tag)}
                  className={cn(
                    'cursor-pointer rounded-full border px-3.5 py-1.5 text-sm! outline-none focus-visible:ring-4 focus-visible:ring-(--brand)/40',
                    tags.includes(tag)
                      ? 'border-(--brand) bg-(--brand) text-white'
                      : 'border-stone-300 bg-white'
                  )}>
                  {tag}
                </button>
              ))}
            </div>
          </div>
          {sections.length === 0 && (
            <p className='py-10 text-center text-stone-600'>No dishes match.</p>
          )}
          {sections.map(section => (
            <section key={section.name} className='flex flex-col gap-3'>
              <h2 className={cn('text-2xl!', MENU_FONT_INFO[settings.font].heading)}>
                {section.name}
              </h2>
              <ul className={MENU_LAYOUT_INFO[settings.layout].list}>
                {section.items.map(dish => (
                  <DishTile key={dish.slug} dish={dish} settings={settings} onOpen={onOpenDish} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
