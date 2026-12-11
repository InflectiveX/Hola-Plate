import { z } from 'zod'

import { FIELD_LIMITS } from '@hola/shared/constants/field-limits'
import { PRODUCT_KEYS } from '@hola/shared/constants/products'
import { RESTAURANT_STATUS } from '@hola/shared/constants/restaurant-status'
import { ROLE_KEYS } from '@hola/shared/constants/roles'

const emailField = z
  .string()
  .trim()
  .min(1, 'Enter your email')
  .max(FIELD_LIMITS.EMAIL, 'Use a shorter email address')
  .pipe(z.email('Enter a valid email, like name@restaurant.com'))

const newPasswordField = z
  .string()
  .min(FIELD_LIMITS.PASSWORD_MIN, `Use at least ${FIELD_LIMITS.PASSWORD_MIN} characters`)
  .max(FIELD_LIMITS.PASSWORD_MAX, `Use ${FIELD_LIMITS.PASSWORD_MAX} characters or fewer`)

const nameField = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `Enter ${label}`)
    .max(FIELD_LIMITS.NAME, `Keep it under ${FIELD_LIMITS.NAME} characters`)

export const signInSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Enter your password')
})

export const customerSignUpSchema = z.object({
  name: nameField('your name'),
  email: emailField,
  password: newPasswordField
})

export const passwordResetRequestSchema = z.object({
  email: emailField
})

const registerAccountFields = z.object({
  ownerName: nameField('your full name'),
  email: emailField,
  password: newPasswordField,
  confirmPassword: z.string().min(1, 'Type your password again')
})

const registerRestaurantFields = z.object({
  restaurantName: nameField('the restaurant name'),
  cuisine: nameField('the cuisine'),
  city: nameField('the city'),
  phone: z
    .string()
    .trim()
    .min(FIELD_LIMITS.PHONE_MIN, 'Enter a phone number guests can call')
    .max(FIELD_LIMITS.PHONE_MAX, 'Enter a shorter phone number')
    .regex(/^[+\d\s()-]+$/, 'Use digits, spaces, +, - or brackets only')
})

const registerProductFields = z.object({
  product: z.enum(PRODUCT_KEYS, { message: 'Choose a product' })
})

const passwordPairSchema = z.object({ password: z.string(), confirmPassword: z.string().min(1) })

/** The whole registration form. `when` runs the match check while later steps are still empty. */
export const registerRestaurantFormSchema = registerAccountFields
  .extend(registerRestaurantFields.shape)
  .extend(registerProductFields.shape)
  .refine(value => value.password === value.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
    when: payload => passwordPairSchema.safeParse(payload.value).success
  })

/** What the API receives: the form without the confirmation field. */
export const registerRestaurantRequestSchema = registerAccountFields
  .omit({ confirmPassword: true })
  .extend(registerRestaurantFields.shape)
  .extend(registerProductFields.shape)

export const authUserSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.string(),
  role: z.enum(ROLE_KEYS),
  restaurantId: z.uuid().nullable()
})

export const authSessionSchema = z.object({
  accessToken: z.string().min(1),
  user: authUserSchema
})

export const accessTokenSchema = z.object({
  accessToken: z.string().min(1)
})

export const registrationResultSchema = z.object({
  restaurantId: z.uuid(),
  status: z.literal(RESTAURANT_STATUS.PENDING_APPROVAL)
})

/** Error body every API error response uses. */
export const apiErrorResponseSchema = z.object({
  statusCode: z.number(),
  error: z.string(),
  message: z.string(),
  details: z.unknown().optional(),
  requestId: z.string().optional()
})

export const resetPasswordFormSchema = z
  .object({
    password: newPasswordField,
    confirmPassword: z.string().min(1, 'Type your password again')
  })
  .refine(value => value.password === value.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
  })
