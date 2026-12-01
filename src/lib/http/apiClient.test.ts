import { afterEach, describe, expect, it, vi } from 'vitest'

import { apiClient } from '@/lib/http/apiClient'
import { ApiError } from '@/lib/http/ApiError'
import { tokenStore } from '@/lib/http/tokenStore'

const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status })

const unauthorized = () => json(401, { statusCode: 401, error: 'Unauthorized', message: 'Expired' })

function stubFetch(handler: (url: string, token: string | null) => Response) {
  const fetchMock = vi.fn(async (url: string, init: RequestInit) =>
    handler(url, (init.headers as Headers).get('Authorization'))
  )
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

const refreshCalls = (fetchMock: ReturnType<typeof stubFetch>) =>
  fetchMock.mock.calls.filter(([url]) => url.endsWith('/auth/refresh')).length

afterEach(() => {
  tokenStore.set(null)
  vi.unstubAllGlobals()
})

describe('apiClient', () => {
  it('refreshes once when several requests expire together', async () => {
    tokenStore.set('old')
    const fetchMock = stubFetch((url, token) => {
      if (url.endsWith('/auth/refresh')) return json(200, { accessToken: 'new' })
      return token === 'Bearer new' ? json(200, { ok: true }) : unauthorized()
    })

    const results = await Promise.all([apiClient('/a'), apiClient('/b'), apiClient('/c')])

    expect(results).toEqual([{ ok: true }, { ok: true }, { ok: true }])
    expect(refreshCalls(fetchMock)).toBe(1)
  })

  it('throws the original error when the session cannot be refreshed', async () => {
    stubFetch(() => unauthorized())

    await expect(apiClient('/auth/me')).rejects.toMatchObject({ statusCode: 401 })
    expect(tokenStore.get()).toBeNull()
  })

  it('reports a failing refresh instead of treating it as signed out', async () => {
    stubFetch(url =>
      url.endsWith('/auth/refresh')
        ? json(429, { statusCode: 429, error: 'Too Many Requests', message: 'Slow down' })
        : unauthorized()
    )

    await expect(apiClient('/auth/me')).rejects.toMatchObject({ statusCode: 429 })
  })

  it('does not refresh for public requests', async () => {
    const fetchMock = stubFetch(() => unauthorized())

    await expect(apiClient('/auth/staff/login', { isPublic: true })).rejects.toBeInstanceOf(
      ApiError
    )
    expect(refreshCalls(fetchMock)).toBe(0)
  })

  it('returns null for an empty response', async () => {
    stubFetch(() => new Response(null, { status: 204 }))

    await expect(apiClient('/auth/logout', { method: 'POST' })).resolves.toBeNull()
  })
})
