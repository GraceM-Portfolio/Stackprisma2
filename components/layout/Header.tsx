'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'

const productLinks = [
  { label: 'All Products', href: '/products' },
  { label: 'ClientFlow', href: '/products/clientflow' },
  { label: 'CollectOS', href: '/products/collectos' },
  { label: 'ProjectDesk', href: '/products/projectdesk' },
  { label: 'BookFlow', href: '/products/bookflow' },
  { label: 'StockPilot', href: '/products/stockpilot' },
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

  useEffect(() => {
    document.body.classList.toggle('menu-open', mobileOpen)
    return () => document.body.classList.remove('menu-open')
  }, [mobileOpen])

  useEffect(() => {
    closeMenus()
  }, [pathname])

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" onClick={closeMenus} aria-label="STACKPRISMA home">
          <span className="brand-logo">S</span>
          <span className="brand-name">STACK<span>PRISMA</span></span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <div className="nav-item">
            <button type="button" className={`nav-link nav-dropdown-trigger ${pathname.startsWith('/products') ? 'active' : ''}`} aria-expanded={productsOpen} onClick={() => { setProductsOpen(!productsOpen); setInsightsOpen(false) }}>
              Products <ChevronDown size={14} className={productsOpen ? 'chevron-open' : ''} />
            </button>
            {productsOpen && <div className="nav-dropdown">{productLinks.map((item) => <Link key={item.label} href={item.href} onClick={closeMenus} className="dropdown-link">{item.label}</Link>)}</div>}
          </div>
          <div className="nav-item">
            <button type="button" className={`nav-link nav-dropdown-trigger ${pathname.startsWith('/insights') ? 'active' : ''}`} aria-expanded={insightsOpen} onClick={() => { setInsightsOpen(!insightsOpen); setProductsOpen(false) }}>
              Insights <ChevronDown size={14} className={insightsOpen ? 'chevron-open' : ''} />
            </button>
            {insightsOpen && <div className="nav-dropdown">{insightLinks.map((item) => <Link key={item.label} href={item.href} onClick={closeMenus} className="dropdown-link">{item.label}</Link>)}</div>}
          </div>
          <Link href="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About</Link>
          <Link href="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>Contact</Link>
        </nav>

        <div className="header-actions">
          <Link href="/contact" className="header-cta">Start a Project <ArrowRight size={15} /></Link>
        </div>

        <button type="button" className="mobile-menu-toggle" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <button className={`mobile-nav-backdrop ${mobileOpen ? 'is-open' : ''}`} type="button" aria-label="Close navigation" tabIndex={mobileOpen ? 0 : -1} onClick={closeMenus} />

      <nav id="mobile-navigation" className={`mobile-nav ${mobileOpen ? 'is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!mobileOpen}>
        <div className="mobile-nav-heading">
          <span>MENU</span>
          <button type="button" onClick={closeMenus} aria-label="Close menu"><X size={21} /></button>
        </div>
        <Link href="/" onClick={closeMenus} className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
        <div className="mobile-nav-group">
          <button type="button" className={`mobile-nav-link mobile-nav-trigger ${pathname.startsWith('/products') ? 'active' : ''}`} onClick={() => setProductsOpen(!productsOpen)} aria-expanded={productsOpen}>
            Products <ChevronDown size={17} className={productsOpen ? 'chevron-open' : ''} />
          </button>
          <div className={`mobile-submenu ${productsOpen ? 'is-expanded' : ''}`}>
            {productLinks.map((item) => <Link key={item.label} href={item.href} onClick={closeMenus}>{item.label}</Link>)}
          </div>
        </div>
        <div className="mobile-nav-group">
          <button type="button" className={`mobile-nav-link mobile-nav-trigger ${pathname.startsWith('/insights') ? 'active' : ''}`} onClick={() => setInsightsOpen(!insightsOpen)} aria-expanded={insightsOpen}>
            Insights <ChevronDown size={17} className={insightsOpen ? 'chevron-open' : ''} />
          </button>
          <div className={`mobile-submenu ${insightsOpen ? 'is-expanded' : ''}`}>
            {insightLinks.map((item) => <Link key={item.label} href={item.href} onClick={closeMenus}>{item.label}</Link>)}
          </div>
        </div>
        <Link href="/about" onClick={closeMenus} className={`mobile-nav-link ${isActive('/about') ? 'active' : ''}`}>About</Link>
        <Link href="/contact" onClick={closeMenus} className={`mobile-nav-link ${isActive('/contact') ? 'active' : ''}`}>Contact</Link>
        <Link href="/contact" onClick={closeMenus} className="mobile-nav-cta">Start a Project <ArrowRight size={16} /></Link>
      </nav>
    </header>
  )
}
