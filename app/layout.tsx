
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
    'STACKPRISMA develops practical business management systems, custom software and digital solutions that help businesses organise operations and work more effectively.',
  metadataBase: new URL('https://stackprisma.gracemmutile.workers.dev'),
  openGraph: {
    title: 'STACKPRISMA | Build. Organise. Grow.',
    description:
      'Practical business management systems, custom software and digital solutions for businesses.',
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
          {children}
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  )
}
