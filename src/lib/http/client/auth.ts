import type {
  AuthSessionDto,
  AuthUserDto,
  CustomerSignUpInput,
  PasswordResetRequestInput,
  RegisterRestaurantRequest,
  RegistrationResultDto,
  SignInInput
} from '@hola/shared'
import { authSessionSchema, authUserSchema, registrationResultSchema } from '@hola/shared'

import { apiClient } from '@/lib/http/apiClient'
import { ApiError } from '@/lib/http/ApiError'
import type { PortalKey } from '@/types/auth'

async function createSession(path: string, body: unknown): Promise<AuthSessionDto> {
  const response = await apiClient(path, { method: 'POST', body, isPublic: true })
  return authSessionSchema.parse(response)
}

/** The signed-in user, restoring the session from the refresh cookie. Null when signed out. */
export async function getSession(): Promise<AuthUserDto | null> {
  try {
    return authUserSchema.parse(await apiClient('/auth/me'))
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 401) return null
    throw error
  }
}

export function createPortalSession(portal: PortalKey, input: SignInInput) {
  return createSession(`/auth/${portal}/login`, input)
}

export function createCustomerAccount(input: CustomerSignUpInput) {
  return createSession('/auth/customer/register', input)
}

export async function deleteSession(): Promise<void> {
  await apiClient('/auth/logout', { method: 'POST', isPublic: true })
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

export async function updatePassword(input: { token: string; password: string }): Promise<void> {
  await apiClient('/auth/password-reset/confirm', { method: 'POST', body: input, isPublic: true })
}
