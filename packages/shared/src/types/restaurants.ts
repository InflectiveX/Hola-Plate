import type { z } from 'zod'

import type {
  registrationFiltersSchema,
  registrationPageSchema,
  registrationSchema,
  rejectRegistrationSchema,
  restaurantDetailsSchema,
  restaurantSchema
} from '@hola/shared/validations/restaurants'

export type RestaurantDto = z.infer<typeof restaurantSchema>
export type RegistrationDto = z.infer<typeof registrationSchema>
export type RegistrationPageDto = z.infer<typeof registrationPageSchema>
export type RegistrationFilters = z.infer<typeof registrationFiltersSchema>
export type RejectRegistrationInput = z.infer<typeof rejectRegistrationSchema>
export type RestaurantDetailsInput = z.input<typeof restaurantDetailsSchema>
export type RestaurantDetails = z.output<typeof restaurantDetailsSchema>
