import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { STALE_TIME } from '@/lib/constants/query'
import { createDishModel, getDishModel } from '@/lib/http/client/menu'
import { menuKeys } from '@/lib/http/queryKeys'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'
import { shrinkPhoto } from '@/lib/utils/shrinkPhoto'

const POLL_MS = 3000

export function useDishModel(id: string) {
  const queryClient = useQueryClient()
  const query = useQuery({
    queryKey: menuKeys.model(id),
    queryFn: () => getDishModel(id),
    staleTime: STALE_TIME.REALTIME,
    refetchInterval: ({ state }) => (state.data?.status === 'PROCESSING' ? POLL_MS : false)
  })
  const create = useMutation({
    mutationFn: async (file: File) => createDishModel({ id, photo: await shrinkPhoto(file) }),
    onSuccess: model => queryClient.setQueryData(menuKeys.model(id), model),
    onError: error => {
      toast.error(getErrorMessage(error))
    }
  })
  return { query, create }
}
