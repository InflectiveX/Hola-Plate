import type { PublicMenuDto } from '@hola/shared'

type Sections = PublicMenuDto['sections']

/** Keeps dishes matching the search and every chosen dietary tag; drops empty sections. */
export function filterSections(sections: Sections, search: string, tags: readonly string[]) {
  const needle = search.trim().toLowerCase()

  return sections
    .map(section => ({
      ...section,
      items: section.items.filter(
        dish =>
          dish.name.toLowerCase().includes(needle) &&
          tags.every(tag => dish.dietaryTags.includes(tag))
      )
    }))
    .filter(section => section.items.length > 0)
}
