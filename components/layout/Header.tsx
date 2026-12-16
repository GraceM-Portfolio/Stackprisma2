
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
  { label: 'SaaS Kits', href: '/products?category=saas-kits' },
  { label: 'Business Systems', href: '/products?category=business-systems' },
  { label: 'Templates & Tools', href: '/products?category=templates' },
]

const insightLinks = [
  { label: 'All Insights', href: '/insights' },
  { label: 'Technology', href: '/insights?category=technology' },
  { label: 'Business', href: '/insights?category=business' },
]

export default function Header() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [insightsOpen, setInsightsOpen] = useState(false)

  const closeMenus = () => {
    setMobileOpen(false)
    setProductsOpen(false)
    setInsightsOpen(false)
  }

  const isActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname.startsWith(href)

  return (
    <header
      className="site-header"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        backgroundColor: 'transparent',
        color: 'var(--white)',
      }}
    >
      <div
        className="header-inner"
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '22px 5%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '30px',
        }}
      >
        <Link
          href="/"
          onClick={closeMenus}
          aria-label="STACKPRISMA home"
          style={{
            color: 'var(--white)',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: '34px',
              height: '34px',
              border: '1px solid var(--lime)',
              display: 'grid',
              placeItems: 'center',
              fontSize: '17px',
              fontWeight: 700,
              color: 'var(--lime)',
            }}
          >
            S
          </span>
          <span
            style={{
              fontSize: '19px',
              fontWeight: 800,
              letterSpacing: '1.5px',
            }}
          >
            STACK<span style={{ color: 'var(--lime)' }}>PRISMA</span>
          </span>
        </Link>

        <nav
          className="desktop-nav"
          aria-label="Main navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '32px',
          }}
        >
          <Link
            href="/"
            className="header-nav-link"
            style={{ color: 'var(--white)', textDecoration: 'none' }}
          >
            Home
          </Link>

          <div
            className="header-dropdown"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
            style={{ position: 'relative' }}
          >
            <button
              type="button"
              onClick={() => {
                setProductsOpen(!productsOpen)
                setInsightsOpen(false)
              }}
              aria-expanded={productsOpen}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'none',
                border: 0,
                color: 'var(--white)',
                cursor: 'pointer',
                font: 'inherit',
              }}
            >
              Products
              <ChevronDown size={15} />
            </button>

            {productsOpen && (
              <div className="header-dropdown-menu">
                {productLinks.map((item) => (
                  <Link
                    href={item.href}
                    key={item.label}
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div
            className="header-dropdown"
            onMouseEnter={() => setInsightsOpen(true)}
            onMouseLeave={() => setInsightsOpen(false)}
            style={{ position: 'relative' }}
          >
            <button
              type="button"
              onClick={() => {
                setInsightsOpen(!insightsOpen)
                setProductsOpen(false)
              }}
              aria-expanded={insightsOpen}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'none',
                border: 0,
                color: 'var(--white)',
                cursor: 'pointer',
                font: 'inherit',
              }}
            >
              Insights
              <ChevronDown size={15} />
            </button>

            {insightsOpen && (
              <div className="header-dropdown-menu">
                {insightLinks.map((item) => (
                  <Link
                    href={item.href}
                    key={item.label}
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/about"
            className="header-nav-link"
            style={{ color: 'var(--white)', textDecoration: 'none' }}
          >
            About
          </Link>

          <Link
            href="/contact"
            className="header-nav-link"
            style={{ color: 'var(--white)', textDecoration: 'none' }}
          >
            Contact
          </Link>
        </nav>

        <Link
          href="/contact"
          className="header-cta"
          style={{
            backgroundColor: 'var(--lime)',
            color: 'var(--black)',
            textDecoration: 'none',
            padding: '13px 20px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '13px',
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          Start a Project
          <ArrowRight size={15} />
        </Link>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: 'none',
            border: 0,
            color: 'var(--white)',
            cursor: 'pointer',
          }}
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="mobile-nav"
          aria-label="Mobile navigation"
          style={{
            backgroundColor: 'var(--black)',
            color: 'var(--white)',
            padding: '20px 6% 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <Link href="/" onClick={closeMenus}>Home</Link>
          <Link href="/products" onClick={closeMenus}>Products</Link>
          <Link href="/insights" onClick={closeMenus}>Insights</Link>
          <Link href="/about" onClick={closeMenus}>About</Link>
          <Link href="/contact" onClick={closeMenus}>Contact</Link>
          <Link
            href="/contact"
            onClick={closeMenus}
            style={{
              color: 'var(--lime)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            Start a Project <ArrowRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  )
}
