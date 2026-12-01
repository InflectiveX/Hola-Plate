import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { createMenuEvent } from '@/lib/http/client/insights'
import { insightKeys } from '@/lib/http/queryKeys'

/** One count per page load, even when moving between the menu and a dish remounts the page. */
const recorded = new Set<string>()

/** Counts one menu visit and each dish opened. No personal data is sent. */
export function useMenuEvents(slug: string, itemSlug: string | undefined, isLive: boolean) {
  const [searchParams] = useSearchParams()
  const queryClient = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: createMenuEvent,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: insightKeys.analytics() }),
    // Deliberately silent: a lost count must never disturb the diner.
    onError: () => undefined
  })
  const fromQr = searchParams.get('src') === 'qr'

  useEffect(() => {
    if (!isLive) return
    const record = (key: string, event: Parameters<typeof createMenuEvent>[0]) => {
      if (recorded.has(key)) return
      recorded.add(key)
      mutate(event)
    }
    record(`menu:${slug}`, { slug, kind: fromQr ? 'QR_SCAN' : 'MENU_VIEW' })
    if (itemSlug) record(`dish:${slug}/${itemSlug}`, { slug, kind: 'DISH_VIEW', itemSlug })
  }, [slug, itemSlug, isLive, fromQr, mutate])
}
