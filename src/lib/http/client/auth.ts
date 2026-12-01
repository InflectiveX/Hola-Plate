import type {
  AuthSessionDto,
  CustomerSignUpInput,
  PasswordResetRequestInput,
  RegisterRestaurantRequest,
  RegistrationResultDto,
  SignInInput
} from '@hola/shared'
import { authSessionSchema, registrationResultSchema } from '@hola/shared'

import { apiClient } from '@/lib/http/apiClient'
import type { PortalKey } from '@/types/auth'

async function createSession(path: string, body: unknown): Promise<AuthSessionDto> {
  const response = await apiClient(path, { method: 'POST', body, isPublic: true })
  return authSessionSchema.parse(response)
}

export function createPortalSession(portal: PortalKey, input: SignInInput) {
  return createSession(`/auth/${portal}/login`, input)
}

export function createCustomerAccount(input: CustomerSignUpInput) {
  return createSession('/auth/customer/register', input)
}

export async function createRestaurantRegistration(
  input: RegisterRestaurantRequest
): Promise<RegistrationResultDto> {
  const response = await apiClient('/auth/restaurants/register', {
    method: 'POST',
    body: input,
    isPublic: true
  })
  return registrationResultSchema.parse(response)
}

export async function createPasswordReset(input: PasswordResetRequestInput): Promise<void> {
  await apiClient('/auth/password-reset', { method: 'POST', body: input, isPublic: true })
}
