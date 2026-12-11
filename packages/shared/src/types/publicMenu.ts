import type { z } from 'zod'

import type {
  publicDishSchema,
  publicMenuResponseSchema,
  publicMenuSchema,
  publicMenuSettingsSchema
} from '@hola/shared/validations/publicMenu'

export type PublicMenuSettings = z.infer<typeof publicMenuSettingsSchema>
export type PublicDishDto = z.infer<typeof publicDishSchema>
export type PublicMenuDto = z.infer<typeof publicMenuSchema>
export type PublicMenuResponseDto = z.infer<typeof publicMenuResponseSchema>
