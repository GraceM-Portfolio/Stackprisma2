
'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

type LocaleContextType = {
  country: string
  currency: string
  setCountry: (country: string) => void
  setCurrency: (currency: string) => void
}

const countryCurrencies: Record<string, string> = {
  KE: 'KES',
  UG: 'UGX',
  TZ: 'TZS',
  RW: 'RWF',
  NG: 'NGN',
  GH: 'GHS',
  ZA: 'ZAR',
  EG: 'EGP',
  MA: 'MAD',
  US: 'USD',
  CA: 'CAD',
  GB: 'GBP',
  IE: 'EUR',
  DE: 'EUR',
  FR: 'EUR',
  NL: 'EUR',
  ES: 'EUR',
  IT: 'EUR',
  JP: 'JPY',
  SG: 'SGD',
  KR: 'KRW',
  IN: 'INR',
  HK: 'HKD',
  MY: 'MYR',
  AU: 'AUD',
  AE: 'AED',
  SA: 'SAR',
  QA: 'QAR',
}

const supportedCountries = new Set(Object.keys(countryCurrencies))

const supportedCurrencies = new Set([
  'KES', 'UGX', 'TZS', 'RWF', 'NGN', 'GHS', 'ZAR', 'EGP',
  'MAD', 'USD', 'CAD', 'GBP', 'EUR', 'JPY', 'SGD', 'KRW',
  'INR', 'HKD', 'MYR', 'AUD', 'AED', 'SAR', 'QAR',
])

const LocaleContext = createContext<LocaleContextType | null>(null)

function savePreference(country: string, currency: string) {
  document.cookie =
    `sp_locale=${country}.${currency}; path=/; max-age=31536000; samesite=lax`
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [country, setCountryState] = useState('US')
  const [currency, setCurrencyState] = useState('USD')

  useEffect(() => {
    const saved = document.cookie
      .split('; ')
      .find((cookie) => cookie.startsWith('sp_locale='))

    if (saved) {
      try {
        const value = decodeURIComponent(
          saved.split('=').slice(1).join('='),
        )

        const [savedCountry, savedCurrency] = value.split('.')

        const validCountry = savedCountry?.toUpperCase()
        const validCurrency = savedCurrency?.toUpperCase()

        if (
          validCountry &&
          validCurrency &&
          supportedCountries.has(validCountry) &&
          supportedCurrencies.has(validCurrency)
        ) {
          setCountryState(validCountry)
          setCurrencyState(validCurrency)
          return
        }
      } catch {
        // Continue with automatic country detection.
      }
    }

    let cancelled = false

    async function detectCountry() {
      try {
        const response = await fetch('/api/geo', {
          cache: 'no-store',
        })

        if (!response.ok) return

        const data: { country?: string } = await response.json()
        const detectedCountry = data.country?.toUpperCase()

        if (
          !cancelled &&
          detectedCountry &&
          supportedCountries.has(detectedCountry)
        ) {
          const detectedCurrency =
            countryCurrencies[detectedCountry]

          setCountryState(detectedCountry)
          setCurrencyState(detectedCurrency)
          savePreference(detectedCountry, detectedCurrency)
        }
      } catch {
        // Keep the USD fallback if country detection is unavailable.
      }
    }

    detectCountry()

    return () => {
      cancelled = true
    }
  }, [])

  const setCountry = useCallback((nextCountry: string) => {
    const normalizedCountry = nextCountry.toUpperCase()

    if (!supportedCountries.has(normalizedCountry)) return

    const nextCurrency = countryCurrencies[normalizedCountry]

    setCountryState(normalizedCountry)
    setCurrencyState(nextCurrency)
    savePreference(normalizedCountry, nextCurrency)
  }, [])

  const setCurrency = useCallback((nextCurrency: string) => {
    const normalizedCurrency = nextCurrency.toUpperCase()

    if (!supportedCurrencies.has(normalizedCurrency)) return

    setCurrencyState(normalizedCurrency)
    savePreference(country, normalizedCurrency)
  }, [country])

  return (
    <LocaleContext.Provider
      value={{ country, currency, setCountry, setCurrency }}
    >
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)

  if (!context) {
    throw new Error('useLocale must be used inside LocaleProvider')
  }

  return context
}
