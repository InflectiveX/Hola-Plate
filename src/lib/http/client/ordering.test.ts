import { afterEach, describe, expect, it, vi } from 'vitest'

import { apiClient } from '@/lib/http/apiClient'
import { createGuestOrder } from '@/lib/http/client/ordering'

vi.mock('@/lib/http/apiClient', () => ({ apiClient: vi.fn() }))

describe('createGuestOrder', () => {
  afterEach(() => vi.clearAllMocks())

  it('sends only the fields the API accepts', async () => {
    const line = { itemSlug: 'crab-curry', quantity: 2, note: '', name: 'Crab', priceCents: 1850 }

    await createGuestOrder({ sessionToken: 'session', items: [line], note: '' })

    expect(vi.mocked(apiClient).mock.calls[0][1]?.body).toEqual({
      items: [{ itemSlug: 'crab-curry', quantity: 2, note: '' }],
      note: ''
    })
  })
})
