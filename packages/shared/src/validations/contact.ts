import { z } from 'zod'

import { FIELD_LIMITS } from '@hola/shared/constants/field-limits'

const text = (message: string, max: number) =>
  z.string().trim().min(1, message).max(max, `Keep it under ${max} characters`)

export const contactRequestSchema = z.object({
  name: text('Enter your name', FIELD_LIMITS.NAME),
  email: z.string().trim().pipe(z.email('Enter a valid email, like name@restaurant.com')),
  restaurant: text('Enter the restaurant name', FIELD_LIMITS.NAME),
  phone: z
    .string()
    .trim()
    .regex(/^$|^[+\d\s()-]{7,20}$/, 'Enter a valid phone number'),
  message: text('Tell us which dishes you want', FIELD_LIMITS.DESCRIPTION)
})

export type ContactRequestInput = z.infer<typeof contactRequestSchema>
