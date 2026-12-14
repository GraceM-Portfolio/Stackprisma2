
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ArrowRight,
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

  const closeMobile = () => setMobileOpen(false)

  return (
    <header id="top" className="site-header">
      <div className="header-inner">

        {/* BRAND */}
        <Link
          href="/"
          className="brand-logo"
          aria-label="STACKPRISMA Home"
          onClick={closeMobile}
        >
          <svg
            className="brand-mark"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M24 2L46 43H2L24 2Z"
              fill="#F7F7F7"
            />
            <path
              d="M24 2L29 32L46 43H2L24 2Z"
              fill="#A9A9A9"
            />
            <path
              d="M24 2L29 32L17 43H2L24 2Z"
              fill="#FFFFFF"
            />
            <path
              d="M29 32L46 43H17L29 32Z"
              fill="#777777"
            />
          </svg>

          <span>STACKPRISMA</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="desktop-nav" aria-label="Main navigation">

          <Link
            href="/"
            className={`nav-link ${pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>

          {/* PRODUCTS */}
          <div className="nav-item">
            <Link
              href="/products"
              className={`nav-link ${isProducts ? 'active' : ''}`}
              aria-haspopup="true"
            >
              Products
              <ChevronDown size={14} />
            </Link>

            <div className="nav-dropdown">
              {productLinks.map((item) => (
                <Link href={item.href} key={item.label}>
                  {item.label}
                  <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </div>

          {/* INSIGHTS */}
          <div className="nav-item">
            <Link
              href="/insights"
              className={`nav-link ${isInsights ? 'active' : ''}`}
              aria-haspopup="true"
            >
              Insights
              <ChevronDown size={14} />
            </Link>

            <div className="nav-dropdown">
              {insightLinks.map((item) => (
                <Link href={item.href} key={item.label}>
                  {item.label}
                  <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/about"
            className={`nav-link ${pathname === '/about' ? 'active' : ''}`}
          >
            About
          </Link>

          <Link
            href="/contact"
            className={`nav-link ${pathname === '/contact' ? 'active' : ''}`}
          >
            Contact
          </Link>
        </nav>

        {/* DESKTOP ACTION */}
        <div className="header-actions">
          <Link
            href="/contact"
            className="header-cta"
          >
            Get Started
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <Link
            href="/"
            onClick={closeMobile}
            className={pathname === '/' ? 'active' : ''}
          >
            Home
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/products"
            onClick={closeMobile}
            className={isProducts ? 'active' : ''}
          >
            Products
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/insights"
            onClick={closeMobile}
            className={isInsights ? 'active' : ''}
          >
            Insights
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/about"
            onClick={closeMobile}
            className={pathname === '/about' ? 'active' : ''}
          >
            About
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/contact"
            onClick={closeMobile}
            className={pathname === '/contact' ? 'active' : ''}
          >
            Contact
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/contact"
            className="mobile-nav-cta"
            onClick={closeMobile}
          >
            Get Started
            <ArrowRight size={17} />
          </Link>
        </nav>
      )}
    </header>
  )
}
