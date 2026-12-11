import { describe, expect, it } from 'vitest'

import { contrastWithWhite } from '@hola/shared'

import { filterSections } from '@/lib/publicMenu/filterSections'

const dish = (name: string, dietaryTags: string[]) => ({
  slug: name,
  name,
  description: '',
  priceCents: 100,
  isAvailable: true,
  calories: null,
  prepMinutes: null,
  allergens: [],
  dietaryTags,
  modelUrl: null,
  photoUrl: null
})

const sections = [
  { name: 'Mains', items: [dish('Crab Curry', []), dish('Veg Kottu', ['Vegan', 'Halal'])] },
  { name: 'Sweets', items: [dish('Watalappan', ['Halal'])] }
]

describe('filterSections', () => {
  it('searches names without case and drops empty sections', () => {
    expect(filterSections(sections, 'CRAB', []).map(section => section.name)).toEqual(['Mains'])
  })

  it('requires every chosen tag', () => {
    const [mains, ...rest] = filterSections(sections, '', ['Vegan', 'Halal'])
    expect(mains.items.map(item => item.name)).toEqual(['Veg Kottu'])
    expect(rest).toEqual([])
  })
})

describe('contrastWithWhite', () => {
  it('passes dark colours and fails light ones', () => {
    expect(contrastWithWhite('#B91C1C')).toBeGreaterThan(4.5)
    expect(contrastWithWhite('#FFFF00')).toBeLessThan(4.5)
  })
})
