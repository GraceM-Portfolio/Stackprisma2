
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

  const linkStyle = (href: string) => ({
    color: pathname === href ? 'var(--blue)' : 'var(--white)',
    textDecoration: 'none' as const,
    fontSize: '13px',
    fontWeight: 500,
    transition: 'color 0.2s ease',
  })

  const dropdownStyle = {
    position: 'absolute' as const,
    top: 'calc(100% + 18px)',
    left: '-18px',
    minWidth: '220px',
    padding: '10px',
    backgroundColor: 'var(--black)',
    border: '1px solid var(--dark-border)',
    borderRadius: '10px',
    boxShadow: '0 12px 35px rgba(0,0,0,0.35)',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '4px',
  }

  const dropdownLinkStyle = {
    color: 'var(--white)',
    textDecoration: 'none',
    padding: '11px 12px',
    fontSize: '13px',
    borderRadius: '6px',
  }

  return (
    <header
      className="site-header"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        background: 'rgba(8,8,8,0.35)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)',
        color: 'var(--white)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--container)',
          margin: '0 auto',
          padding: '18px 5%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '28px',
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
              width: '35px',
              height: '35px',
              display: 'grid',
              placeItems: 'center',
              border: '1px solid var(--blue)',
              borderRadius: '9px',
              color: 'var(--blue)',
              fontSize: '18px',
              fontWeight: 800,
              boxShadow: '0 0 14px var(--blue-glow)',
            }}
          >
            S
          </span>

          <span
            style={{
              fontSize: '18px',
              fontWeight: 800,
              letterSpacing: '1.4px',
            }}
          >
            STACK<span style={{ color: 'var(--blue)' }}>PRISMA</span>
          </span>
        </Link>

        <nav
          className="desktop-nav"
          aria-label="Main navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '30px',
          }}
        >
          <Link href="/" style={linkStyle('/')}>
            Home
          </Link>

          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                setProductsOpen(!productsOpen)
                setInsightsOpen(false)
              }}
              aria-expanded={productsOpen}
              style={{
                background: 'none',
                border: 0,
                padding: 0,
                color: pathname.startsWith('/products')
                  ? 'var(--blue)'
                  : 'var(--white)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                fontSize: '13px',
              }}
            >
              Products <ChevronDown size={14} />
            </button>

            {productsOpen && (
              <div style={dropdownStyle}>
                {productLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMenus}
                    style={dropdownLinkStyle}
                    className="header-dropdown-link"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setInsightsOpen(true)}
            onMouseLeave={() => setInsightsOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                setInsightsOpen(!insightsOpen)
                setProductsOpen(false)
              }}
              aria-expanded={insightsOpen}
              style={{
                background: 'none',
                border: 0,
                padding: 0,
                color: pathname.startsWith('/insights')
                  ? 'var(--blue)'
                  : 'var(--white)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                fontSize: '13px',
              }}
            >
              Insights <ChevronDown size={14} />
            </button>

            {insightsOpen && (
              <div style={dropdownStyle}>
                {insightLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMenus}
                    style={dropdownLinkStyle}
                    className="header-dropdown-link"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/about" style={linkStyle('/about')}>
            About
          </Link>

          <Link href="/contact" style={linkStyle('/contact')}>
            Contact
          </Link>
        </nav>

        <Link
          href="/contact"
          className="header-project-button"
          style={{
            background: 'var(--blue)',
            color: 'var(--black)',
            padding: '12px 19px',
            borderRadius: '50px',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '9px',
            fontSize: '12px',
            fontWeight: 700,
            boxShadow: '0 0 20px var(--blue-glow)',
            flexShrink: 0,
          }}
        >
          Start a Project <ArrowRight size={15} />
        </Link>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 0,
            color: 'var(--blue)',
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
            background: 'var(--black)',
            borderTop: '1px solid var(--dark-border)',
            padding: '22px 6% 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/products' },
            { label: 'Insights', href: '/insights' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenus}
              style={linkStyle(item.href)}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={closeMenus}
            style={{
              color: 'var(--blue)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: 700,
            }}
          >
            Start a Project <ArrowRight size={16} />
          </Link>
        </nav>
      )}
    </header>
  )
}
