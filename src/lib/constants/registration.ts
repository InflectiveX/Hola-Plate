import { PRODUCTS, type RegisterRestaurantFormInput } from '@hola/shared'

interface RegistrationStep {
  title: string
  fields: readonly (keyof RegisterRestaurantFormInput)[]
}

export const REGISTRATION_STEPS: readonly RegistrationStep[] = [
  { title: 'Your account', fields: ['ownerName', 'email', 'password', 'confirmPassword'] },
  { title: 'Your restaurant', fields: ['restaurantName', 'cuisine', 'city', 'phone'] },
  { title: 'Your product', fields: ['product'] }
]

export const PRODUCT_OPTIONS = [
  {
    value: PRODUCTS.AIB,
    title: 'AI Menu Builder',
    description: 'AI-written menus, 3D and AR dishes, a branded public menu and QR codes.'
  },
  {
    value: PRODUCTS.RMS,
    title: 'Restaurant Management',
    description: 'Everything in AI Menu Builder, plus table ordering, kitchen display and staff.'
  }
] as const

export const APPROVAL_STEPS = [
  'We have received your registration.',
  'A HoloPlate admin reviews your details.',
  'You get an email when your restaurant is approved.'
] as const
