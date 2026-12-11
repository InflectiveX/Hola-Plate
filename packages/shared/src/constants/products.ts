export const PRODUCTS = {
  AIB: 'AIB',
  RMS: 'RMS'
} as const

export type Product = (typeof PRODUCTS)[keyof typeof PRODUCTS]

export const PRODUCT_KEYS = Object.values(PRODUCTS) as [Product, ...Product[]]
