import { formatUsd } from '@/lib/displayPricing'

type RegionalPriceProps = {
  basePrice: number
  showDetails?: boolean
}

// Retain the existing component interface for the product detail pages.
export default function RegionalPrice({ basePrice, showDetails = true }: RegionalPriceProps) {
  return (
    <div className="sp-regional-pricing">
      <strong className="sp-regional-amount">{formatUsd(basePrice)}</strong>
      <p className="sp-regional-currency-note">All prices are in USD. Your card issuer may convert the amount into your local currency and apply fees.</p>
      {showDetails && (
        <div className="sp-regional-details">
          <p><b>Included in the standard price:</b> Initial setup, configuration and basic customisation of supported existing features.</p>
          <p><b>Quoted separately:</b> Additional modules, substantial workflow changes, new functionality and extra integrations.</p>
        </div>
      )}
    </div>
  )
}
