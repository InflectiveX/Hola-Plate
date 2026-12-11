import { useState } from 'react'

import type { PublicMenuDto } from '@hola/shared'

import { filterSections } from '@/lib/publicMenu/filterSections'

/** What the diner has narrowed the menu to: search, section, diet and 3D dishes only. */
export function useMenuFilterState(sections: PublicMenuDto['sections']) {
  const [search, setSearch] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [sectionName, setSectionName] = useState('')
  const [isArOnly, setArOnly] = useState(false)

  const visible = filterSections(sections, search, tags)
    .filter(section => !sectionName || section.name === sectionName)
    .map(section => ({
      ...section,
      // Dishes with a picture lead: they are what draws a diner in.
      items: section.items
        .filter(dish => !isArOnly || dish.modelUrl)
        .sort((first, second) => Number(!first.photoUrl) - Number(!second.photoUrl))
    }))
    .filter(section => section.items.length > 0)

  const toggleTag = (tag: string) =>
    setTags(current =>
      current.includes(tag) ? current.filter(item => item !== tag) : [...current, tag]
    )

  return {
    visible,
    search,
    setSearch,
    tags,
    toggleTag,
    sectionName,
    setSectionName,
    isArOnly,
    setArOnly
  }
}
