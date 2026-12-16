
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react'

const productLinks = [
  { label: 'All Products', href: '/products' },
  { label: 'Notion Templates', href: '/products#notion-templates' },
  { label: 'Business Templates', href: '/products#business-templates' },
  { label: 'Website Templates', href: '/products#website-templates' },
  { label: 'Planners & Trackers', href: '/products#planners' },
  { label: 'Social Media Templates', href: '/products#social-media' },
]

const insightLinks = [
  { label: 'All Articles', href: '/insights' },
  { label: 'Business', href: '/insights?category=business' },
  { label: 'Productivity', href: '/insights?category=productivity' },
  { label: 'Finance', href: '/insights?category=finance' },
  { label: 'Guides', href: '/insights?category=guides' },
]

export default function Header() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const isProducts = pathname.startsWith('/products')
  const isInsights = pathname.startsWith('/insights')
  const isAbout = pathname.startsWith('/about')
  const isContact = pathname.startsWith('/contact')

  const closeMobile = () => setMobileOpen(false)

  const navClass = (active: boolean) =>
    `group inline-flex items-center gap-1.5 py-3 text-[11px] font-semibold tracking-[0.04em] transition-colors duration-200 ${
      active ? 'text-[#D5FF27]' : 'text-white/75 hover:text-white'
    }`

  return (
    <header
      id="top"
      className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080808]/55 text-white backdrop-blur-md"
    >
      <div className="mx-auto flex h-[76px] w-[90%] max-w-[1440px] items-center justify-between">
        {/* BRAND */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="STACKPRISMA Home"
          onClick={closeMobile}
        >
          <svg
            className="h-8 w-8"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <path d="M24 2L46 43H2L24 2Z" fill="#F8F7F5" />
            <path d="M24 2L29 32L46 43H2L24 2Z" fill="#A9A9A9" />
            <path d="M24 2L29 32L17 43H2L24 2Z" fill="#FFFFFF" />
            <path d="M29 32L46 43H17L29 32Z" fill="#777777" />
          </svg>
          <span className="text-[15px] font-bold tracking-[0.16em]">
            STACK<span className="font-normal text-white/65">PRISMA</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Main navigation"
        >
          <Link href="/" className={navClass(pathname === '/')}>
            Home
          </Link>

          {/* PRODUCTS DROPDOWN */}
          <div className="group relative">
            <Link
              href="/products"
              className={navClass(isProducts)}
              aria-haspopup="true"
            >
              Products
              <ChevronDown
                size={13}
                className="transition-transform duration-200 group-hover:rotate-180"
              />
            </Link>

            <div className="invisible absolute left-0 top-full z-50 w-[245px] translate-y-2 border border-white/10 bg-[#101010] p-2 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {productLinks.map((item, index) => (
                <Link
                  href={item.href}
                  key={item.label}
                  className={`flex items-center justify-between px-3 py-3 text-[11px] transition-colors hover:bg-white/[0.06] hover:text-[#D5FF27] ${
                    index === 0
                      ? 'mb-1 border-b border-white/10 font-bold text-white'
                      : 'text-white/65'
                  }`}
                >
                  {item.label}
                  <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>
          </div>

          {/* INSIGHTS DROPDOWN */}
          <div className="group relative">
            <Link
              href="/insights"
              className={navClass(isInsights)}
              aria-haspopup="true"
            >
              Insights
              <ChevronDown
                size={13}
                className="transition-transform duration-200 group-hover:rotate-180"
              />
            </Link>

            <div className="invisible absolute left-0 top-full z-50 w-[205px] translate-y-2 border border-white/10 bg-[#101010] p-2 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {insightLinks.map((item, index) => (
                <Link
                  href={item.href}
                  key={item.label}
                  className={`flex items-center justify-between px-3 py-3 text-[11px] transition-colors hover:bg-white/[0.06] hover:text-[#D5FF27] ${
                    index === 0
                      ? 'mb-1 border-b border-white/10 font-bold text-white'
                      : 'text-white/65'
                  }`}
                >
                  {item.label}
                  <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>
          </div>

          <Link href="/about" className={navClass(isAbout)}>
            About
          </Link>

          <Link href="/contact" className={navClass(isContact)}>
            Contact
          </Link>
        </nav>

        {/* DESKTOP CTA */}
        <Link
          href="/contact"
          className="hidden min-h-[41px] items-center gap-3 rounded-full bg-[#D5FF27] px-5 text-[11px] font-bold text-black transition-all hover:-translate-y-0.5 hover:bg-[#E4FF72] lg:inline-flex"
        >
          Start a Project
          <ArrowRight size={15} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#D5FF27] hover:text-[#D5FF27] lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#080808] px-[5%] pb-7 pt-3 shadow-2xl lg:hidden"
          aria-label="Mobile navigation"
        >
          {[
            { label: 'Home', href: '/', active: pathname === '/' },
            { label: 'Products', href: '/products', active: isProducts },
            { label: 'Insights', href: '/insights', active: isInsights },
            { label: 'About', href: '/about', active: isAbout },
            { label: 'Contact', href: '/contact', active: isContact },
          ].map((item) => (
            <Link
              href={item.href}
              key={item.label}
              onClick={closeMobile}
              className={`flex items-center justify-between border-b border-white/10 py-4 text-sm transition-colors hover:text-[#D5FF27] ${
                item.active ? 'text-[#D5FF27]' : 'text-white/80'
              }`}
            >
              {item.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={closeMobile}
            className="mt-6 flex min-h-[48px] items-center justify-center gap-3 bg-[#D5FF27] px-5 text-xs font-bold text-black"
          >
            Start a Project
            <ArrowRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  )
}
