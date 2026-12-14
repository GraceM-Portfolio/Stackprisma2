
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'STACKPRISMA | Build. Organise. Grow.',
    template: '%s | STACKPRISMA',
  },
  description:
    'Premium digital templates, planners, productivity tools and practical insights for modern creators, professionals and businesses.',
  metadataBase: new URL('https://stackprisma.com'),
  openGraph: {
    title: 'STACKPRISMA | Build. Organise. Grow.',
    description:
      'Premium digital products and practical insights to help you work smarter and grow.',
    siteName: 'STACKPRISMA',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
