// USD is the canonical catalogue price. Other currencies are display estimates,
// never an authoritative checkout amount.
export const countryCurrencies: Record<string, string> = {
  KE: 'KES', UG: 'UGX', TZ: 'TZS', RW: 'RWF',
  NG: 'NGN', GH: 'GHS', ZA: 'ZAR', EG: 'EGP', MA: 'MAD',
  US: 'USD', CA: 'CAD', GB: 'GBP',// All STACKPRISMA website prices use USD.
const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'code',
  maximumFractionDigits: 0,
})

export function formatUsd(basePrice: number): string {
  return usdFormatter.format(basePrice)
}

// Compatibility for components that previously requested regional prices.
// Currency and exchange-rate arguments are intentionally ignored.
export function formatDisplayPrice(basePrice: number, _currency?: string, _rate?: number) {
  return { amount: formatUsd(basePrice), isConverted: false }
}

  IE: 'EUR', DE: 'EUR', FR: 'EUR', NL: 'EUR', ES: 'EUR', IT: 'EUR',
  JP: 'JPY', SG: 'SGD', KR: 'KRW', IN: 'INR', HK: 'HKD', MY: 'MYR',
  AU: 'AUD', AE: 'AED', SA: 'SAR', QA: 'QAR',
}
export const supportedCurrencies = Array.from(new Set(Object.values(countryCurrencies)))

export type RateQuote = { rate: number; date: string }
export type ExchangeRates = Record<string, RateQuote>

export function formatUsd(basePrice: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'code',
    maximumFractionDigits: 0,
  }).format(basePrice)
}

export function formatDisplayPrice(basePrice: number, currency: string, rate?: number) {
  if (
    currency === 'USD' ||
    !supportedCurrencies.includes(currency) ||
    typeof rate !== 'number' ||
    !Number.isFinite(rate) ||
    rate <= 0 ||
    !Number.isFinite(basePrice * rate)
  ) {
    return { amount: formatUsd(basePrice), isConverted: false }
  }

  const local = new Intl.NumberFormat('en', {
    style: 'currency',
    currency,
    currencyDisplay: 'code',
    maximumFractionDigits: 0,
  }).format(basePrice * rate)

  return { amount: `≈ ${local}`, isConverted: true }
}
