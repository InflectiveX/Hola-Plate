import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { InstallCard } from '@/components/organisms/pwa/InstallCard'

const render = (isStandalone: boolean) => {
  vi.stubGlobal('window', {
    addEventListener: () => undefined,
    matchMedia: () => ({ matches: isStandalone, addEventListener: () => undefined }),
    localStorage: { getItem: () => null }
  })
  vi.stubGlobal('navigator', {})
  return renderToStaticMarkup(createElement(InstallCard))
}

afterEach(() => vi.unstubAllGlobals())

describe('InstallCard', () => {
  it('invites a browser visitor to install', () => {
    expect(render(false)).toContain('Install app')
  })

  it('stays hidden inside the installed app', () => {
    expect(render(true)).toBe('')
  })
})
