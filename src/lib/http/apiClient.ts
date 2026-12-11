import { accessTokenSchema, apiErrorResponseSchema } from '@hola/shared'

import { env } from '@/lib/config/env'
import { ApiError } from '@/lib/http/ApiError'
import { tokenStore } from '@/lib/http/tokenStore'

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  /** Sign-in and registration calls: no auth header and no refresh retry. */
  isPublic?: boolean
  headers?: Record<string, string>
}

const OFFLINE_MESSAGE = "We can't reach HoloPlate right now. Check your connection and try again."
const REFRESH_LOCK = 'holoplate-session-refresh'

let pendingRefresh: Promise<boolean> | null = null

async function send(path: string, options: RequestOptions) {
  const { method = 'GET', body, isPublic } = options
  const headers = new Headers(options.headers)
  const token = tokenStore.get()
  // A Blob (a photo) goes as it is, with its own type. Everything else is JSON.
  const isFile = body instanceof Blob
  if (body !== undefined) headers.set('Content-Type', isFile ? body.type : 'application/json')
  if (token && !isPublic) headers.set('Authorization', `Bearer ${token}`)

  try {
    return await fetch(`${env.apiUrl}${path}`, {
      method,
      headers,
      credentials: 'include',
      // JSON.stringify(undefined) is undefined, so a request without a body stays without one.
      body: body instanceof Blob ? body : JSON.stringify(body)
    })
  } catch {
    throw new ApiError(0, OFFLINE_MESSAGE)
  }
}

async function toApiError(response: Response): Promise<ApiError> {
  const body: unknown = await response.json().catch(() => null)
  const parsed = apiErrorResponseSchema.safeParse(body)
  const message = parsed.success ? parsed.data.message : OFFLINE_MESSAGE
  return new ApiError(response.status, message)
}

async function requestNewToken(): Promise<boolean> {
  const response = await send('/auth/refresh', { method: 'POST', isPublic: true })
  if (response.status === 401) {
    tokenStore.set(null)
    return false
  }
  // A server or rate-limit failure is not a sign-out, so report it.
  if (!response.ok) throw await toApiError(response)
  const { accessToken } = accessTokenSchema.parse(await response.json())
  tokenStore.set(accessToken)
  return true
}

/**
 * Each refresh token works once, and reusing one ends the session. So concurrent requests share
 * one refresh, and a browser lock makes other tabs wait their turn.
 */
function refreshAccessToken(): Promise<boolean> {
  const locks = globalThis.navigator?.locks
  pendingRefresh ??= (
    locks ? locks.request(REFRESH_LOCK, requestNewToken) : requestNewToken()
  ).finally(() => {
    pendingRefresh = null
  })
  return pendingRefresh
}

/** The only place in the app that calls fetch. Throws ApiError on any non-OK response. */
export async function apiClient(path: string, options: RequestOptions = {}): Promise<unknown> {
  const tokenUsed = tokenStore.get()
  let response = await send(path, options)

  if (response.status === 401 && !options.isPublic) {
    // Another request may have refreshed while this one was in flight.
    const hasNewToken = tokenStore.get() !== tokenUsed && tokenStore.get() !== null
    if (hasNewToken || (await refreshAccessToken())) response = await send(path, options)
  }

  if (!response.ok) throw await toApiError(response)
  if (response.status === 204) return null
  return response.json().catch(() => {
    throw new ApiError(response.status, OFFLINE_MESSAGE)
  })
}
