// All STACKPRISMA website prices use USD.

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'code',
  maximumFractionDigits: 0,
})

export function formatUsd(basePrice: number): string {
  return usdFormatter.format(basePrice)
}

export function formatDisplayPrice(
  basePrice: number,
  _currency?: string,
  _rate?: number
) {
  return {
    amount: formatUsd(basePrice),
    isConverted: false,
  }
}
