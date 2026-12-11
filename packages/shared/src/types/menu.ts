import type { z } from 'zod'

import type {
  categoryInputSchema,
  categorySchema,
  menuAccessSchema,
  menuFiltersSchema,
  menuItemFormSchema,
  menuItemPageSchema,
  menuItemSchema
} from '@hola/shared/validations/menu'

export type CategoryDto = z.infer<typeof categorySchema>
export type CategoryInput = z.infer<typeof categoryInputSchema>
export type MenuAccessDto = z.infer<typeof menuAccessSchema>
export type MenuItemDto = z.infer<typeof menuItemSchema>
export type MenuItemPageDto = z.infer<typeof menuItemPageSchema>
export type MenuFilters = z.infer<typeof menuFiltersSchema>
export type MenuItemFormInput = z.infer<typeof menuItemFormSchema>
