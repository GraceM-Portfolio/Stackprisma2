export const regionalPrices: Record<string, Record<number, number>> = {
  KES: { 219: 28500, 269: 34900, 299: 38900, 349: 45500 },
  NGN: { 219: 305000, 269: 379000, 299: 419000, 349: 489000 },
  ZAR: { 219: 3899, 269: 4799, 299: 5299, 349: 6199 },
  GHS: { 219: 2699, 269: 3199, 299: 3599, 349: 4199 },
  UGX: { 219: 929000, 269: 1129000, 299: 1259000, 349: 1469000 },
  TZS: { 219: 599000, 269: 729000, 299: 819000, 349: 949000 },
  GBP: { 219: 179, 269: 219, 299: 239, 349: 279 },
  EUR: { 219: 209, 269: 249, 299: 279, 349: 329 },
  CAD: { 219: 319, 269: 389, 299: 439, 349: 509 },
  AUD: { 219: 349, 269: 419, 299: 469, 349: 549 },
  AED: { 219: 799, 269: 999, 299: 1099, 349: 1299 },
  SGD: { 219: 289, 269: 359, 299: 399, 349: 459 },
}

export function formatSystemPrice(
  basePrice: number,
  currency: string
): { amount: string; isRegional: boolean } {
  const regionalPrice = regionalPrices[currency]?.[basePrice]

  if (regionalPrice !== undefined) {
    return {
      amount: new Intl.NumberFormat('en', {
        style: 'currency',
        currency,
        currencyDisplay: 'code',
        maximumFractionDigits: 0,
      }).format(regionalPrice),
      isRegional: true,
    }
  }

  return {
    amount: new Intl.NumberFormat('en', {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'code',
      maximumFractionDigits: 0,
    }).format(basePrice),
    isRegional: false,
  }
}
