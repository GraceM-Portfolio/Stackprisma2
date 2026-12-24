'use client'

import { useLocale } from '@/components/providers/LocaleProvider'
import { formatDisplayPrice, formatUsd } from '@/lib/displayPricing'

type RegionalPriceProps = {
  basePrice: number
  showDetails?: boolean
}

export default function RegionalPrice({ basePrice, showDetails = true }: RegionalPriceProps) {
  const { currency, rate, rateDate, ratesLoading } = useLocale()
  const price = formatDisplayPrice(basePrice, currency, rate)

  let currencyNote = 'Standard price in USD.'
  if (price.isConverted) {
    currencyNote = `Estimated local equivalent of ${formatUsd(basePrice)}.${rateDate ? ` Reference rate dated ${rateDate}.` : ''} Final amount is confirmed at checkout.`
  } else if (currency !== 'USD') {
    currencyNote = ratesLoading
      ? 'Standard USD price while local exchange rates are loading.'
      : 'A current local exchange rate is unavailable. Showing the standard USD price.'
  }

  return (
    <div className="sp-regional-pricing">
      <strong className="sp-regional-amount">{price.amount}</strong>
      <p className="sp-regional-currency-note">{currencyNote}</p>
      {showDetails && (
        <div className="sp-regional-details">
          <p><b>Included in the standard price:</b> Initial setup, configuration and basic customisation of supported existing features.</p>
          <p><b>Quoted separately:</b> Additional modules, substantial workflow changes, new functionality and extra integrations.</p>
        </div>
      )}
    </div>
  )
}
