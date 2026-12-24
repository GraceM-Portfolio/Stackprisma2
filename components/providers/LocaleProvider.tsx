'use client'

import { createContext, useContext, type ReactNode } from 'react'

type LocaleValue = {
  country: string
  currency: string
  setCountry: (country: string) => void
  setCurrency: (currency: string) => void
  rate?: number
  rateDate?: string
  ratesLoading: boolean
}

// Retain the existing Header and RootLayout API without detecting location,
// reading or writing locale cookies, or fetching exchange rates.
// The country value is a compatibility default, not the visitor's location.
const locale: LocaleValue = {
  country: 'US',
  currency: 'USD',
  setCountry: () => {},
  setCurrency: () => {},
  rate: 1,
  ratesLoading: false,
}

const LocaleContext = createContext<LocaleValue>(locale)

export function LocaleProvider({ children }: { children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  return useContext(LocaleContext)
}
