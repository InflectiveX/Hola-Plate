const PRICE_FORMAT = new Intl.NumberFormat('en-GB', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})

/** No currency symbol until restaurants can choose their currency. */
export function formatPrice(cents: number | null): string {
  return cents === null ? 'No price' : PRICE_FORMAT.format(cents / 100)
}
