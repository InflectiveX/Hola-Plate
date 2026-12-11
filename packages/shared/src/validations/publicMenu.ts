import { z } from 'zod'

import { FIELD_LIMITS } from '@hola/shared/constants/field-limits'

export const MENU_FONTS = ['modern', 'classic', 'bold'] as const
export const MENU_LAYOUTS = ['grid', 'list', 'magazine'] as const

const MIN_CONTRAST = 4.5

/** WCAG contrast ratio between a #RRGGBB colour and white. The API checks the same rule. */
export function contrastWithWhite(color: string): number {
  const weights = [0.2126, 0.7152, 0.0722]
  const luminance = weights.reduce((sum, weight, index) => {
    const channel = parseInt(color.slice(1 + index * 2, 3 + index * 2), 16) / 255
    const linear = channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    return sum + weight * linear
  }, 0)
  return 1.05 / (luminance + 0.05)
}

export const publicMenuSettingsSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3, 'Use at least 3 characters')
    .max(FIELD_LIMITS.NAME, 'Use 50 characters or fewer')
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and single hyphens'),
  brandColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Use a colour like #B91C1C')
    .refine(
      color => contrastWithWhite(color) >= MIN_CONTRAST,
      'White text is hard to read on this colour. Choose a darker one'
    ),
  font: z.enum(MENU_FONTS),
  layout: z.enum(MENU_LAYOUTS),
  tagline: z.string().trim().max(FIELD_LIMITS.DESCRIPTION, 'Use 150 characters or fewer'),
  showCalories: z.boolean(),
  showAllergens: z.boolean(),
  showPrepTime: z.boolean(),
  isPublic: z.boolean()
})

export const publicDishSchema = z.object({
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  priceCents: z.number().nullable(),
  isAvailable: z.boolean(),
  calories: z.number().nullable(),
  prepMinutes: z.number().nullable(),
  allergens: z.array(z.string()),
  dietaryTags: z.array(z.string()),
  modelUrl: z.string().nullable(),
  photoUrl: z.string().nullable()
})

export const publicMenuSchema = z.object({
  isAvailable: z.boolean(),
  restaurant: z.object({
    name: z.string(),
    cuisine: z.string(),
    city: z.string(),
    phone: z.string()
  }),
  // The server's stored settings are trusted; no form rules here.
  settings: z.object({
    slug: z.string(),
    brandColor: z.string(),
    font: z.enum(MENU_FONTS),
    layout: z.enum(MENU_LAYOUTS),
    tagline: z.string(),
    showCalories: z.boolean(),
    showAllergens: z.boolean(),
    showPrepTime: z.boolean(),
    isPublic: z.boolean()
  }),
  sections: z.array(z.object({ name: z.string(), items: z.array(publicDishSchema) }))
})

export const publicMenuResponseSchema = z.object({
  redirectTo: z.string().optional(),
  menu: publicMenuSchema.optional()
})
