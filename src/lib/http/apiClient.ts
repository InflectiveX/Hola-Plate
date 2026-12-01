import { accessTokenSchema, apiErrorResponseSchema } from '@hola/shared'

import { env } from '@/lib/config/env'
import { ApiError } from '@/lib/http/ApiError'
import { tokenStore } from '@/lib/http/tokenStore'

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  /** Sign-in and registration calls: no auth header and no refresh retry. */
  isPublic?: boolean
}

const OFFLINE_MESSAGE = "We can't reach HoloPlate right now. Check your connection and try again."

async function send(path: string, { method = 'GET', body, isPublic }: RequestOptions) {
  const headers = new Headers()
  const token = tokenStore.get()
  if (body !== undefined) headers.set('Content-Type', 'application/json')
  if (token && !isPublic) headers.set('Authorization', `Bearer ${token}`)

  try {
    return await fetch(`${env.apiUrl}${path}`, {
      method,
      headers,
      credentials: 'include',
      body: body === undefined ? undefined : JSON.stringify(body)
    })
  } catch {
    throw new ApiError(0, OFFLINE_MESSAGE)
  }
}

async function refreshAccessToken(): Promise<boolean> {
  const response = await send('/auth/refresh', { method: 'POST', isPublic: true })
  if (!response.ok) {
    tokenStore.set(null)
    return false
  }
  const { accessToken } = accessTokenSchema.parse(await response.json())
  tokenStore.set(accessToken)
  return true
}

async function toApiError(response: Response): Promise<ApiError> {
  const body: unknown = await response.json().catch(() => null)
  const parsed = apiErrorResponseSchema.safeParse(body)
  const message = parsed.success ? parsed.data.message : OFFLINE_MESSAGE
  return new ApiError(response.status, message)
}

/** The only place in the app that calls fetch. Throws ApiError on any non-OK response. */
export async function apiClient(path: string, options: RequestOptions = {}): Promise<unknown> {
  let response = await send(path, options)

  const canRetry = response.status === 401 && !options.isPublic
  if (canRetry && (await refreshAccessToken())) response = await send(path, options)

  if (!response.ok) throw await toApiError(response)
  if (response.status === 204) return null
  return response.json().catch(() => {
    throw new ApiError(response.status, OFFLINE_MESSAGE)
  })
}
