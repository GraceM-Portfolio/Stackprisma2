'use client'

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { Globe2, X } from 'lucide-react'
import {
  countryCurrencies,
  supportedCurrencies,
  type ExchangeRates,
} from '@/lib/displayPricing'

type LocaleValue = {
  country: string
  currency: string
  setCountry: (country: string) => void
  setCurrency: (currency: string) => void
  rate?: number
  rateDate?: string
  ratesLoading: boolean
}

const LocaleContext = createContext<LocaleValue>({
  country: 'US',
  currency: 'USD',
  setCountry: () => {},
  setCurrency: () => {},
  ratesLoading: false,
})

const choiceCookie = 'sp_currency_choice'
const localeCookie = 'sp_locale'
const maxAge = 31536000

function readCookie(name: string): string | undefined {
  try {
    const prefix = `${name}=`
    const entry = document.cookie.split(';').map(item => item.trim()).find(item => item.startsWith(prefix))
    return entry ? decodeURIComponent(entry.slice(prefix.length)) : undefined
  } catch {
    return undefined
  }
}

function savePreference(country: string, currency: string) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${localeCookie}=${encodeURIComponent(country + '.' + currency)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`
  document.cookie = `${choiceCookie}=1; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`
}

function countryName(country: string) {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(country) || country
  } catch {
    return country
  }
}

function currencyName(currency: string) {
  try {
    return new Intl.DisplayNames(['en'], { type: 'currency' }).of(currency) || currency
  } catch {
    return currency
  }
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [country, updateCountry] = useState('US')
  const [currency, updateCurrency] = useState('USD')
  const [rates, setRates] = useState<ExchangeRates>({})
  const [ratesLoading, setRatesLoading] = useState(true)
  const [suggestion, setSuggestion] = useState<{ country: string; currency: string } | null>(null)
  const explicitlyChosen = useRef(false)
  const active = useRef({ country: 'US', currency: 'USD' })

  function applyChoice(nextCountry: string, nextCurrency: string) {
    explicitlyChosen.current = true
    active.current = { country: nextCountry, currency: nextCurrency }
    updateCountry(nextCountry)
    updateCurrency(nextCurrency)
    setSuggestion(null)
    try { savePreference(nextCountry, nextCurrency) } catch { /* cookies may be disabled */ }
  }

  function setCountry(nextCountry: string) {
    const code = nextCountry.toUpperCase()
    if (!Object.prototype.hasOwnProperty.call(countryCurrencies, code)) return
    applyChoice(code, countryCurrencies[code])
  }

  function setCurrency(nextCurrency: string) {
    const code = nextCurrency.toUpperCase()
    if (!supportedCurrencies.includes(code)) return
    applyChoice(active.current.country, code)
  }

  useEffect(() => {
    const controller = new AbortController()

    // Only restore a choice explicitly made under the new opt-in flow.
    // A legacy sp_locale cookie may have been automatically set by detection.
    if (readCookie(choiceCookie) === '1') {
      const [savedCountry, savedCurrency] = (readCookie(localeCookie) || '').split('.')
      if (
        Object.prototype.hasOwnProperty.call(countryCurrencies, savedCountry) &&
        supportedCurrencies.includes(savedCurrency)
      ) {
        explicitlyChosen.current = true
        active.current = { country: savedCountry, currency: savedCurrency }
        updateCountry(savedCountry)
        updateCurrency(savedCurrency)
      }
    }

    async function loadRates(): Promise<ExchangeRates> {
      try {
        const response = await fetch('/api/exchange-rates', { signal: controller.signal })
        if (!response.ok) return {}
        const payload = await response.json() as { rates?: ExchangeRates }
        const available: ExchangeRates = {}
        for (const code of supportedCurrencies) {
          const quote = payload.rates?.[code]
          if (quote && Number.isFinite(quote.rate) && quote.rate > 0 && typeof quote.date === 'string') {
            available[code] = quote
          }
        }
        return available
      } catch {
        return {}
      }
    }

    async function detectCountry(): Promise<string> {
      if (explicitlyChosen.current) return 'US'
      try {
        const response = await fetch('/api/geo', { signal: controller.signal, cache: 'no-store' })
        if (!response.ok) return 'US'
        const payload = await response.json() as { country?: string }
        return typeof payload.country === 'string' ? payload.country.toUpperCase() : 'US'
      } catch {
        return 'US'
      }
    }

    Promise.all([loadRates(), detectCountry()]).then(([available, detected]) => {
      if (controller.signal.aborted) return
      setRates(available)
      setRatesLoading(false)
      const local = countryCurrencies[detected]
      if (!explicitlyChosen.current && local && local !== 'USD' && available[local]) {
        setSuggestion({ country: detected, currency: local })
      }
    })

    return () => controller.abort()
  }, [])

  const rate = currency === 'USD' ? 1 : rates[currency]?.rate
  const rateDate = currency === 'USD' ? undefined : rates[currency]?.date

  return (
    <LocaleContext.Provider value={{ country, currency, setCountry, setCurrency, rate, rateDate, ratesLoading }}>
      {children}

      {suggestion && (
        <aside className="sp-currency-suggestion" aria-label="Currency preference" aria-live="polite">
          <div className="sp-currency-suggestion-top">
            <Globe2 size={23} strokeWidth={1.7} aria-hidden="true" />
            <button
              type="button"
              className="sp-currency-dismiss"
              aria-label="Dismiss and keep USD"
              onClick={() => applyChoice('US', 'USD')}
            >
              <X size={19} aria-hidden="true" />
            </button>
          </div>
          <h2>Shopping from {countryName(suggestion.country)}?</h2>
          <p>
            Would you like to view estimated prices in {currencyName(suggestion.currency)} ({suggestion.currency})?
            You can change your preference at any time.
          </p>
          <div className="sp-currency-actions">
            <button type="button" onClick={() => applyChoice(suggestion.country, suggestion.currency)}>
              View in {suggestion.currency}
            </button>
            <button type="button" onClick={() => applyChoice('US', 'USD')}>
              Keep USD
            </button>
          </div>
          <p className="sp-currency-note">Standard prices remain in USD. Final payment currency is confirmed at checkout.</p>
        </aside>
      )}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  return useContext(LocaleContext)
}
