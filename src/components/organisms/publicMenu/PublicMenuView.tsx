import { Box } from 'lucide-react'
import type { CSSProperties } from 'react'

import { DIETARY_TAGS, FIELD_LIMITS, type PublicMenuDto } from '@hola/shared'

import { HoloPlateLogo } from '@/app/components/landing/atoms/HoloPlateLogo'
import { cn } from '@/app/components/ui/utils'
import { DishTile, FilterChip, MenuHero } from '@/components/molecules/publicMenu'
import { SearchField } from '@/components/shared'
import { MENU_FONT_INFO, MENU_LAYOUT_INFO } from '@/lib/constants/publicMenu'
import { useMenuFilterState } from '@/lib/publicMenu/useMenuFilterState'

interface PublicMenuViewProps {
  menu: PublicMenuDto
  onOpenDish: (slug: string) => void
}

/** The menu a diner sees. Also used for the owner's preview. */
export function PublicMenuView({ menu, onOpenDish }: PublicMenuViewProps) {
  const { settings } = menu
  const filters = useMenuFilterState(menu.sections)
  const dishes = menu.sections.flatMap(section => section.items)
  const featured = dishes.find(dish => dish.modelUrl && dish.photoUrl && dish.isAvailable)
  const usedTags = DIETARY_TAGS.filter(tag => dishes.some(dish => dish.dietaryTags.includes(tag)))
  const brand = { '--brand': settings.brandColor } as CSSProperties

  return (
    // @container: the layout follows the space given, so the owner's narrow preview stays tidy.
    <div style={brand} className='@container min-h-full bg-stone-50 font-app text-stone-900'>
      <MenuHero menu={menu} featured={featured} onOpen={onOpenDish} />
      {!menu.isAvailable && (
        <p className='px-6 py-16 text-center text-stone-600'>
          This menu is temporarily unavailable.
        </p>
      )}
      {menu.isAvailable && menu.sections.length === 0 && (
        <p className='px-6 py-16 text-center text-stone-600'>Menu coming soon.</p>
      )}
      {menu.sections.length > 0 && (
        <>
          <div className='sticky top-0 z-10 border-b border-stone-200 bg-white/95 backdrop-blur'>
            <div className='mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 @4xl:flex-row @4xl:items-center'>
              <div className='@4xl:w-72 @4xl:shrink-0'>
                <label htmlFor='menu-search' className='sr-only'>
                  Search dishes
                </label>
                <SearchField
                  id='menu-search'
                  value={filters.search}
                  placeholder='Search dishes'
                  maxLength={FIELD_LIMITS.NAME}
                  onSearch={filters.setSearch}
                />
              </div>
              <div
                role='group'
                aria-label='Menu filters'
                className='-mx-4 flex gap-2 overflow-x-auto px-4 py-1'>
                <FilterChip
                  isActive={!filters.sectionName}
                  onClick={() => filters.setSectionName('')}>
                  All
                </FilterChip>
                {menu.sections.map(section => (
                  <FilterChip
                    key={section.name}
                    isActive={filters.sectionName === section.name}
                    onClick={() => filters.setSectionName(section.name)}>
                    {section.name}
                  </FilterChip>
                ))}
                {dishes.some(dish => dish.modelUrl) && (
                  <FilterChip
                    isActive={filters.isArOnly}
                    onClick={() => filters.setArOnly(!filters.isArOnly)}>
                    <Box aria-hidden='true' className='size-4' />
                    3D & AR
                  </FilterChip>
                )}
                {usedTags.map(tag => (
                  <FilterChip
                    key={tag}
                    isActive={filters.tags.includes(tag)}
                    onClick={() => filters.toggleTag(tag)}>
                    {tag}
                  </FilterChip>
                ))}
              </div>
            </div>
          </div>
          <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 py-6'>
            {filters.visible.length === 0 && (
              <p className='py-10 text-center text-stone-600'>No dishes match.</p>
            )}
            {filters.visible.map(section => (
              <section key={section.name} className='flex flex-col gap-4'>
                <h2
                  className={cn(
                    'flex items-baseline gap-2 text-2xl!',
                    MENU_FONT_INFO[settings.font].heading
                  )}>
                  {section.name}
                  <span className='font-app text-sm font-normal text-stone-500'>
                    {section.items.length}
                  </span>
                </h2>
                <ul className={MENU_LAYOUT_INFO[settings.layout].list}>
                  {section.items.map(dish => (
                    <DishTile key={dish.slug} dish={dish} settings={settings} onOpen={onOpenDish} />
                  ))}
                </ul>
              </section>
            ))}
            <footer className='flex items-center justify-center gap-2 pt-4 text-xs text-stone-500'>
              Powered by <HoloPlateLogo size={28} />
            </footer>
          </div>
        </>
      )}
    </div>
  )
}
