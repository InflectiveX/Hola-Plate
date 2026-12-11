import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import {
  type RestaurantDetails,
  type RestaurantDetailsInput,
  restaurantDetailsSchema,
  type RestaurantDto
} from '@hola/shared'

import { updateOwnRegistration } from '@/lib/http/client/restaurants'
import { restaurantKeys } from '@/lib/http/queryKeys'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

export function useRestaurantDetailsForm(restaurant: RestaurantDto, onSaved: () => void) {
  const queryClient = useQueryClient()
  const form = useForm<RestaurantDetailsInput, unknown, RestaurantDetails>({
    resolver: zodResolver(restaurantDetailsSchema),
    defaultValues: {
      restaurantName: restaurant.name,
      cuisine: restaurant.cuisine,
      city: restaurant.city,
      phone: restaurant.phone
    }
  })
  const save = useMutation({
    mutationFn: updateOwnRegistration,
    onSuccess: updated => {
      queryClient.setQueryData(restaurantKeys.own(), updated)
      toast.success('Details saved')
      onSaved()
      return queryClient.invalidateQueries({ queryKey: restaurantKeys.own() })
    },
    onError: error => {
      toast.error(getErrorMessage(error))
    }
  })

  const handleSave = form.handleSubmit(values => save.mutate(values))

  return {
    register: form.register,
    errors: form.formState.errors,
    handleSave,
    isSaving: save.isPending
  }
}
