
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { NextResponse } from 'next/server'

export const runtime = 'edge'
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { cf } = getCloudflareContext()

    const country =
      (cf as { country?: string } | undefined)?.country ?? 'US'

    return NextResponse.json(
      { country },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    )
  } catch (error) {
    console.error('Country detection failed:', error)

    return NextResponse.json(
      { country: 'US' },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    )
  }
}
