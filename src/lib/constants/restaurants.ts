import { type Product, PRODUCTS, RESTAURANT_STATUS, type RestaurantStatus } from '@hola/shared'

interface StatusInfo {
  label: string
  badge: string
  /** Wash behind the top of a ticket card. */
  tint: string
  title: string
  message: string
}

export const STATUS_INFO: Record<RestaurantStatus, StatusInfo> = {
  [RESTAURANT_STATUS.PENDING_APPROVAL]: {
    label: 'Pending',
    badge: 'bg-accent/15 text-foreground',
    tint: 'from-accent/25',
    title: 'Waiting for approval',
    message: 'A HoloPlate admin is reviewing your details. You can check back here any time.'
  },
  [RESTAURANT_STATUS.ACTIVE]: {
    label: 'Active',
    badge: 'bg-success/15 text-success',
    tint: 'from-success/20',
    title: 'Your restaurant is live',
    message: 'Menu, QR code and staff tools are being built and will appear here.'
  },
  [RESTAURANT_STATUS.REJECTED]: {
    label: 'Rejected',
    badge: 'bg-destructive/10 text-destructive',
    tint: 'from-destructive/15',
    title: 'Registration not approved',
    message: 'Please contact HoloPlate about the reason below.'
  },
  [RESTAURANT_STATUS.SUSPENDED]: {
    label: 'Suspended',
    badge: 'bg-muted text-muted-foreground',
    tint: 'from-muted',
    title: 'Restaurant suspended',
    message: 'Your restaurant is paused. Please contact HoloPlate.'
  }
}

export const PRODUCT_LABELS: Record<Product, string> = {
  [PRODUCTS.AIB]: 'AI Menu Builder',
  [PRODUCTS.RMS]: 'Restaurant Management'
}
