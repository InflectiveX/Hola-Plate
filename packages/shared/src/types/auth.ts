import type { z } from 'zod'

import type {
  authSessionSchema,
  authUserSchema,
  customerSignUpSchema,
  passwordResetRequestSchema,
  registerRestaurantFormSchema,
  registerRestaurantRequestSchema,
  registrationResultSchema,
  resetPasswordFormSchema,
  signInSchema
} from '@hola/shared/validations/auth'

export type SignInInput = z.infer<typeof signInSchema>
export type CustomerSignUpInput = z.infer<typeof customerSignUpSchema>
export type PasswordResetRequestInput = z.infer<typeof passwordResetRequestSchema>
export type RegisterRestaurantFormInput = z.infer<typeof registerRestaurantFormSchema>
export type RegisterRestaurantRequest = z.infer<typeof registerRestaurantRequestSchema>
export type AuthUserDto = z.infer<typeof authUserSchema>
export type AuthSessionDto = z.infer<typeof authSessionSchema>
export type RegistrationResultDto = z.infer<typeof registrationResultSchema>
export type ResetPasswordFormInput = z.infer<typeof resetPasswordFormSchema>
