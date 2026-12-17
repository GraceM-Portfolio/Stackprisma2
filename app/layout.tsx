
import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { LocaleProvider } from '@/components/providers/LocaleProvider'

export const metadata: Metadata = {
  title: {
    default: 'STACKPRISMA | Build. Organise. Grow.',
    template: '%s | STACKPRISMA',
  },
  description:
    'Commercial software plug-ins, SaaS foundations, and custom engineering built to help technical teams ship faster.',
  metadataBase: new URL('https://stackprisma.gracemmutile.workers.dev'),
  openGraph: {
    title: 'STACKPRISMA | Build. Organise. Grow.',
    description:
      'Commercial software plug-ins, SaaS foundations, and custom engineering for modern teams.',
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
        <LocaleProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  )
}
