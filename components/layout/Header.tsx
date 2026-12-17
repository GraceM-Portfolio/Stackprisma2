
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { useLocale } from '@/components/providers/LocaleProvider'

const productLinks = [
  { label: 'All Systems', href: '/products' },
  { label: 'CompanyPro', href: '/products/companypro' },
  { label: 'StockPilot', href: '/products/stockpilot' },
  { label: 'BillFlow', href: '/products/billflow' },
  { label: 'ProjectDesk', href: '/products/projectdesk' },
  { label: 'ProcurePro', href: '/products/procurepro' },
]

const insightLinks = [
  { label: 'All Insights', href: '/insights' },
  { label: 'Business', href: '/insights?category=business' },
  { label: 'Productivity', href: '/insights?category=productivity' },
]

const countries = [
  ['KE', 'Kenya'],
  ['UG', 'Uganda'],
  ['TZ', 'Tanzania'],
  ['RW', 'Rwanda'],
  ['NG', 'Nigeria'],
  ['GH', 'Ghana'],
  ['ZA', 'South Africa'],
  ['EG', 'Egypt'],
  ['MA', 'Morocco'],
  ['US', 'United States'],
  ['CA', 'Canada'],
  ['GB', 'United Kingdom'],
  ['IE', 'Ireland'],
  ['DE', 'Germany'],
  ['FR', 'France'],
  ['NL', 'Netherlands'],
  ['ES', 'Spain'],
  ['IT', 'Italy'],
  ['JP', 'Japan'],
  ['SG', 'Singapore'],
  ['KR', 'South Korea'],
  ['IN', 'India'],
  ['HK', 'Hong Kong'],
  ['MY', 'Malaysia'],
  ['AU', 'Australia'],
  ['AE', 'United Arab Emirates'],
  ['SA', 'Saudi Arabia'],
  ['QA', 'Qatar'],
] as const

const currencies = [
  'KES', 'UGX', 'TZS', 'RWF', 'NGN', 'GHS', 'ZAR', 'EGP',
  'MAD', 'USD', 'CAD', 'GBP', 'EUR', 'JPY', 'SGD', 'KRW',
  'INR', 'HKD', 'MYR', 'AUD', 'AED', 'SAR', 'QAR',
]

function LocaleControls() {
  const { country, currency, setCountry, setCurrency } = useLocale()

  return (
    <div className="sp-locale-controls">
      <label className="sp-locale-field">
        <span className="sp-locale-label">Country</span>
        <select
          aria-label="Select your country"
          value={country}
          onChange={(event) => setCountry(event.target.value)}
        >
          {countries.map(([code, name]) => (
            <option key={code} value={code}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <label className="sp-locale-field">
        <span className="sp-locale-label">Currency</span>
        <select
          aria-label="Select your currency"
          value={currency}
          onChange={(event) => setCurrency(event.target.value)}
        >
          {currencies.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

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

  useEffect(() => {
    document.body.classList.toggle('menu-open', mobileOpen)

    return () => {
      document.body.classList.remove('menu-open')
    }
  }, [mobileOpen])

  useEffect(() => {
    closeMenus()
  }, [pathname])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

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

          <div className="nav-item">
            <button
              type="button"
              className={`nav-link nav-dropdown-trigger ${
                pathname.startsWith('/products') ? 'active' : ''
              }`}
              aria-label="Open systems menu"
              aria-expanded={productsOpen}
              onClick={() => {
                setProductsOpen(!productsOpen)
                setInsightsOpen(false)
              }}
            >
              Systems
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

          <div className="nav-item">
            <button
              type="button"
              className={`nav-link nav-dropdown-trigger ${
                pathname.startsWith('/insights') ? 'active' : ''
              }`}
              aria-label="Open insights menu"
              aria-expanded={insightsOpen}
              onClick={() => {
                setInsightsOpen(!insightsOpen)
                setProductsOpen(false)
              }}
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
          <LocaleControls />

          <Link href="/contact" className="header-cta">
            Start Your Project Today <ArrowRight size={15} />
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
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <button
        className={`mobile-nav-backdrop ${mobileOpen ? 'is-open' : ''}`}
        type="button"
        aria-label="Close navigation"
        tabIndex={mobileOpen ? 0 : -1}
        onClick={closeMenus}
      />

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div className="mobile-nav-heading">
          <span>MENU</span>

          <button
            type="button"
            onClick={closeMenus}
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <div className="mobile-locale-section">
          <span className="mobile-locale-heading">YOUR REGION</span>
          <LocaleControls />
        </div>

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
            onClick={() => {
              setProductsOpen(!productsOpen)
              setInsightsOpen(false)
            }}
            aria-expanded={productsOpen}
          >
            Systems
            <ChevronDown
              size={17}
              className={productsOpen ? 'chevron-open' : ''}
            />
          </button>

          <div
            className={`mobile-submenu ${
              productsOpen ? 'is-expanded' : ''
            }`}
            inert={!productsOpen}
          >
            {productLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenus}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mobile-nav-group">
          <button
            type="button"
            className={`mobile-nav-link mobile-nav-trigger ${
              pathname.startsWith('/insights') ? 'active' : ''
            }`}
            onClick={() => {
              setInsightsOpen(!insightsOpen)
              setProductsOpen(false)
            }}
            aria-expanded={insightsOpen}
          >
            Insights
            <ChevronDown
              size={17}
              className={insightsOpen ? 'chevron-open' : ''}
            />
          </button>

          <div
            className={`mobile-submenu ${
              insightsOpen ? 'is-expanded' : ''
            }`}
            inert={!insightsOpen}
          >
            {insightLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenus}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <Link
          href="/about"
          onClick={closeMenus}
          className={`mobile-nav-link ${
            isActive('/about') ? 'active' : ''
          }`}
          tabIndex={mobileOpen ? 0 : -1}
        >
          About
        </Link>

        <Link
          href="/contact"
          onClick={closeMenus}
          className={`mobile-nav-link ${
            isActive('/contact') ? 'active' : ''
          }`}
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
          Start Your Project Today <ArrowRight size={16} />
        </Link>
      </nav>
    </header>
  )
}
