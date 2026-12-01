import { type RegistrationFilters, registrationFiltersSchema } from '@hola/shared'

import { useUrlFilters } from '@/lib/hooks/useUrlFilters'

export function useRegistrationFilters() {
  return useUrlFilters<RegistrationFilters>(registrationFiltersSchema, [
    'search',
    'status',
    'product'
  ])
}
