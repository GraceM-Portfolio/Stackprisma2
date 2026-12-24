import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { LocaleProvider } from '@/components/providers/LocaleProvider'

const title = 'STACKPRISMA | Build. Organize. Grow.'
const description =
  'Business software. Without the unnecessary complexity. Discover premium business management systems and custom software designed to bring clarity, structure and control to the way businesses operate.'

export const metadata: Metadata = {
  title: {
    default: title,
    template: '%s | STACKPRISMA',
  },
  description,
  metadataBase: new URL('https://stackprisma.gracemmutile.workers.dev'),
  openGraph: {
    title,
    description,
    siteName: 'STACKPRISMA',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LocaleProvider>
          <Header />
          {children}
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  )
}
