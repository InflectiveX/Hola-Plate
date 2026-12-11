import { toast } from 'sonner'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { watchPwa } from '@/lib/pwa/watchPwa'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { warning: vi.fn(), dismiss: vi.fn() }) }))
vi.mock('virtual:pwa-register', () => ({ registerSW: vi.fn(() => vi.fn()) }))

afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

describe('watchPwa', () => {
  it('warns when offline at launch and clears the warning once back online', () => {
    const page = new EventTarget()
    vi.stubGlobal('window', page)
    vi.stubGlobal('navigator', { onLine: false })

    const stop = watchPwa()
    expect(toast.warning).toHaveBeenCalledTimes(1)

    page.dispatchEvent(new Event('online'))
    expect(toast.dismiss).toHaveBeenCalledTimes(1)

    stop()
    page.dispatchEvent(new Event('offline'))
    expect(toast.warning).toHaveBeenCalledTimes(1)
  })
})
