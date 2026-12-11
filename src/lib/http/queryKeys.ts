import type { MenuFilters, RegistrationFilters } from '@hola/shared'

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

export const menuKeys = {
  all: ['menu'] as const,
  access: () => [...menuKeys.all, 'access'] as const,
  categories: () => [...menuKeys.all, 'categories'] as const,
  model: (id: string) => [...menuKeys.all, 'model', id] as const,
  lists: () => [...menuKeys.all, 'items'] as const,
  list: (filters: MenuFilters) => [...menuKeys.lists(), filters] as const
}

export const publicMenuKeys = {
  all: ['public-menu'] as const,
  bySlug: (slug: string) => [...publicMenuKeys.all, 'menu', slug] as const,
  settings: () => [...publicMenuKeys.all, 'settings'] as const,
  demoModel: () => [...publicMenuKeys.all, 'demo-model'] as const
}

export const qrKeys = {
  image: (url: string) => ['qr', url] as const
}

export const orderingKeys = {
  all: ['ordering'] as const,
  tables: () => [...orderingKeys.all, 'tables'] as const,
  bill: (tableId: string) => [...orderingKeys.all, 'bill', tableId] as const,
  orders: () => [...orderingKeys.all, 'orders'] as const,
  orderList: (filters: object) => [...orderingKeys.orders(), filters] as const,
  join: (token: string) => ['table-join', token] as const,
  visit: (sessionToken: string) => ['table-visit', sessionToken] as const
}

export const insightKeys = {
  visits: () => ['account', 'visits'] as const,
  favourites: () => ['account', 'favourites'] as const,
  analytics: () => ['analytics'] as const,
  summary: (days: number) => [...insightKeys.analytics(), days] as const
}
