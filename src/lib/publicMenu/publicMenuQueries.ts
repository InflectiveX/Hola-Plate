import type { LoaderFunctionArgs } from 'react-router'
import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { STALE_TIME } from '@/lib/constants/query'
import {
  getPublicMenu,
  getPublicMenuSettings,
  updatePublicMenuSettings
} from '@/lib/http/client/publicMenu'
import { publicMenuKeys } from '@/lib/http/queryKeys'
import { queryClient } from '@/lib/queryClient'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

export const publicMenuQuery = (slug: string) =>
  queryOptions({
    queryKey: publicMenuKeys.bySlug(slug),
    queryFn: () => getPublicMenu(slug),
    staleTime: STALE_TIME.REALTIME
  })

export const publicSettingsQuery = queryOptions({
  queryKey: publicMenuKeys.settings(),
  queryFn: getPublicMenuSettings,
  staleTime: STALE_TIME.DEFAULT
})

/** Starts loading the menu before the page renders. The page shows any failure. */
export async function loadPublicMenu({ params }: LoaderFunctionArgs) {
  if (params.slug) await queryClient.prefetchQuery(publicMenuQuery(params.slug))
  return null
}

export function useSavePublicSettings() {
  const client = useQueryClient()

  return useMutation({
    mutationFn: updatePublicMenuSettings,
    onSuccess: settings => {
      client.setQueryData(publicMenuKeys.settings(), settings)
      toast.success('Public menu saved')
      return client.invalidateQueries({ queryKey: publicMenuKeys.all })
    },
    onError: error => {
      toast.error(getErrorMessage(error))
    }
  })
}
