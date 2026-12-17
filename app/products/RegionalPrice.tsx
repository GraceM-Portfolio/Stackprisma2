'use client'

import { useLocale } from '@/components/providers/LocaleProvider'
import { formatSystemPrice } from '@/lib/pricing'

type RegionalPriceProps = {
  basePrice: number
}

export default function RegionalPrice({
  basePrice,
}: RegionalPriceProps) {
  const { currency } = useLocale()
  const price = formatSystemPrice(basePrice, currency)

  return (
    <>
      <strong>{price.amount}</strong>

      <span className="product-detail-price-note">
        One-time standard price
        {price.isRegional
          ? ' for your selected currency.'
          : ' (USD base price; regional pricing is not currently listed for this currency).'}
        {' '}Includes initial setup, configuration and basic customisation
        of supported existing features. Additional modules, substantial
        workflow changes, new functionality and extra integrations are
        quoted separately.
      </span>
    </>
  )
}
