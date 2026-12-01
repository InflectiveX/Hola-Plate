import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import {
  createCategory,
  deleteCategory,
  updateCategory,
  updateCategoryOrder
} from '@/lib/http/client/menu'
import { menuKeys } from '@/lib/http/queryKeys'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

export function useCategoryMutations() {
  const queryClient = useQueryClient()
  const refresh = () => queryClient.invalidateQueries({ queryKey: menuKeys.all })
  const showError = (error: unknown) => {
    toast.error(getErrorMessage(error))
  }

  return {
    create: useMutation({ mutationFn: createCategory, onSuccess: refresh, onError: showError }),
    rename: useMutation({ mutationFn: updateCategory, onSuccess: refresh, onError: showError }),
    remove: useMutation({ mutationFn: deleteCategory, onSuccess: refresh, onError: showError }),
    reorder: useMutation({
      mutationFn: updateCategoryOrder,
      onSuccess: refresh,
      onError: showError
    })
  }
}
