import type { RegistrationFilters } from '@hola/shared'

export const authKeys = {
  all: ['auth'] as const,
  session: () => [...authKeys.all, 'session'] as const,
  registration: () => [...authKeys.all, 'registration'] as const
}

export const restaurantKeys = {
  all: ['restaurants'] as const,
  own: () => [...restaurantKeys.all, 'own'] as const,
  lists: () => [...restaurantKeys.all, 'registrations'] as const,
  list: (filters: RegistrationFilters) => [...restaurantKeys.lists(), filters] as const
}
