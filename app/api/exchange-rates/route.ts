import { NextResponse } from 'next/server'
import { supportedCurrencies, type ExchangeRates } from '@/lib/displayPricing'

export const dynamic = 'force-dynamic'

const REFRESH_MS = 60 * 60 * 1000
const MAX_RATE_AGE_MS = 14 * 24 * 60 * 60 * 1000
const allowed = new Set(supportedCurrencies.filter(currency => currency !== 'USD'))
let cached: { rates: ExchangeRates; expires: number } | undefined
let pending: Promise<ExchangeRates> | undefined

async function fetchRates(): Promise<ExchangeRates> {
  const response = await fetch('https://api.frankfurter.dev/v2/rates?base=USD', {
    signal: AbortSignal.timeout(7000),
    cache: 'no-store',
  })
  if (!response.ok) throw new Error('Exchange rate source unavailable')

  const rows: unknown = await response.json()
  if (!Array.isArray(rows)) throw new Error('Unexpected exchange rate response')

  const rates: ExchangeRates = {}
  const now = Date.now()

  for (const row of rows) {
    if (!row || typeof row !== 'object') continue
    const { base, quote, rate, date } = row
    if (base !== 'USD' || typeof quote !== 'string' || !allowed.has(quote)) continue
    if (typeof rate !== 'number' || !Number.isFinite(rate) || rate <= 0) continue
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue
    const timestamp = Date.parse(date + 'T00:00:00Z')
    if (!Number.isFinite(timestamp) || timestamp > now + 86400000 || now - timestamp > MAX_RATE_AGE_MS) continue
    if (!rates[quote] || date > rates[quote].date) rates[quote] = { rate, date }
  }

  if (!Object.keys(rates).length) throw new Error('No current supported exchange rates')
  return rates
}

export async function GET() {
  try {
    if (!cached || cached.expires <= Date.now()) {
      if (!pending) pending = fetchRates()
      try {
        const rates = await pending
        cached = { rates, expires: Date.now() + REFRESH_MS }
      } finally {
        pending = undefined
      }
    }
    return NextResponse.json({ rates: cached.rates }, {
      headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600' },
    })
  } catch {
    return NextResponse.json({ rates: {} }, {
      status: 503,
      headers: { 'Cache-Control': 'no-store' },
    })
  }
}
