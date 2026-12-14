
import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'STACKPRISMA | Build. Organise. Grow.',
    template: '%s | STACKPRISMA',
  },
  description:
    'Premium digital templates, planners and practical insights for modern creators, professionals and businesses.',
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
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
