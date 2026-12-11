import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { MENU_ITEM_STATUS, type MenuItemPageDto, type MenuItemStatus } from '@hola/shared'

import {
  saveMenuItem,
  updateMenuItemAvailability,
  updateMenuItemStatus
} from '@/lib/http/client/menu'
import { menuKeys } from '@/lib/http/queryKeys'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

const STATUS_MESSAGES: Record<MenuItemStatus, string> = {
  [MENU_ITEM_STATUS.PUBLISHED]: 'is published',
  [MENU_ITEM_STATUS.DRAFT]: 'is now a draft',
  [MENU_ITEM_STATUS.ARCHIVED]: 'is archived'
}

export function useMenuItemMutations() {
  const queryClient = useQueryClient()
  // Category dish counts change along with the dishes.
  const refresh = () => queryClient.invalidateQueries({ queryKey: menuKeys.all })
  const showError = (error: unknown) => {
    toast.error(getErrorMessage(error))
  }

  const save = useMutation({
    mutationFn: saveMenuItem,
    onSuccess: item => {
      toast.success(`${item.name} is saved`)
      return refresh()
    },
    onError: showError
  })

  const setStatus = useMutation({
    mutationFn: updateMenuItemStatus,
    onSuccess: item => {
      toast.success(`${item.name} ${STATUS_MESSAGES[item.status]}`)
      return refresh()
    },
    onError: showError
  })

  const setAvailability = useMutation({
    mutationFn: updateMenuItemAvailability,
    // Shown at once; the previous pages come back if the server says no.
    onMutate: async ({ id, isAvailable }) => {
      const queryKey = menuKeys.lists()
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueriesData<MenuItemPageDto>({ queryKey })
      queryClient.setQueriesData<MenuItemPageDto>({ queryKey }, page =>
        page
          ? {
              ...page,
              items: page.items.map(item => (item.id === id ? { ...item, isAvailable } : item))
            }
          : page
      )
      return previous
    },
    onSuccess: item => {
      toast.success(`${item.name} is ${item.isAvailable ? 'available again' : 'sold out'}`)
      return refresh()
    },
    onError: (error, _input, previous) => {
      previous?.forEach(([key, data]) => queryClient.setQueryData<MenuItemPageDto>(key, data))
      showError(error)
      return refresh()
    }
  })

  return { save, setStatus, setAvailability }
}
