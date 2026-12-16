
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

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          onClick={closeMenus}
          aria-label="STACKPRISMA home"
        >
          <span className="brand-logo">S</span>
          <span className="brand-name">
            STACK<span>PRISMA</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link
            href="/"
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            Home
          </Link>

          <div
            className="nav-item"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              className={`nav-link nav-dropdown-trigger ${
                pathname.startsWith('/products') ? 'active' : ''
              }`}
              onClick={() => {
                setProductsOpen(!productsOpen)
                setInsightsOpen(false)
              }}
              aria-expanded={productsOpen}
              aria-haspopup="true"
            >
              Products
              <ChevronDown
                size={14}
                className={productsOpen ? 'chevron-open' : ''}
              />
            </button>

            {productsOpen && (
              <div className="nav-dropdown">
                {productLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMenus}
                    className="dropdown-link"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div
            className="nav-item"
            onMouseEnter={() => setInsightsOpen(true)}
            onMouseLeave={() => setInsightsOpen(false)}
          >
            <button
              type="button"
              className={`nav-link nav-dropdown-trigger ${
                pathname.startsWith('/insights') ? 'active' : ''
              }`}
              onClick={() => {
                setInsightsOpen(!insightsOpen)
                setProductsOpen(false)
              }}
              aria-expanded={insightsOpen}
              aria-haspopup="true"
            >
              Insights
              <ChevronDown
                size={14}
                className={insightsOpen ? 'chevron-open' : ''}
              />
            </button>

            {insightsOpen && (
              <div className="nav-dropdown">
                {insightLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMenus}
                    className="dropdown-link"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/about"
            className={`nav-link ${isActive('/about') ? 'active' : ''}`}
          >
            About
          </Link>

          <Link
            href="/contact"
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
          >
            Contact
          </Link>
        </nav>

        <div className="header-actions">
          <Link href="/contact" className="header-cta">
            Start a Project
            <ArrowRight size={15} />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <Link
          href="/"
          onClick={closeMenus}
          className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`}
          tabIndex={mobileOpen ? 0 : -1}
        >
          Home
        </Link>

        <div className="mobile-nav-group">
          <button
            type="button"
            className={`mobile-nav-link mobile-nav-trigger ${
              pathname.startsWith('/products') ? 'active' : ''
            }`}
            onClick={() => setProductsOpen(!productsOpen)}
            aria-expanded={productsOpen}
            tabIndex={mobileOpen ? 0 : -1}
          >
            Products
            <ChevronDown size={16} />
          </button>

          {productsOpen && (
            <div className="mobile-submenu">
              {productLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenus}
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="mobile-nav-group">
          <button
            type="button"
            className={`mobile-nav-link mobile-nav-trigger ${
              pathname.startsWith('/insights') ? 'active' : ''
            }`}
            onClick={() => setInsightsOpen(!insightsOpen)}
            aria-expanded={insightsOpen}
            tabIndex={mobileOpen ? 0 : -1}
          >
            Insights
            <ChevronDown size={16} />
          </button>

          {insightsOpen && (
            <div className="mobile-submenu">
              {insightLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenus}
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/about"
          onClick={closeMenus}
          className={`mobile-nav-link ${isActive('/about') ? 'active' : ''}`}
          tabIndex={mobileOpen ? 0 : -1}
        >
          About
        </Link>

        <Link
          href="/contact"
          onClick={closeMenus}
          className={`mobile-nav-link ${isActive('/contact') ? 'active' : ''}`}
          tabIndex={mobileOpen ? 0 : -1}
        >
          Contact
        </Link>

        <Link
          href="/contact"
          onClick={closeMenus}
          className="mobile-nav-cta"
          tabIndex={mobileOpen ? 0 : -1}
        >
          Start a Project
          <ArrowRight size={16} />
        </Link>
      </nav>
    </header>
  )
}
