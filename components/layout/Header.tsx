
'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Menu,
  X,
  Search,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react'
import { usePathname } from 'next/navigation'

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Insights', href: '/insights', dropdown: true },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          href="/"
          className="brand-logo"
          aria-label="STACKPRISMA home"
          onClick={() => setMenuOpen(false)}
        >
          <svg
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
            className="brand-mark"
          >
            <path
              d="M24 2L46 43H2L24 2Z"
              fill="white"
            />
            <path
              d="M24 2L29 32L46 43H2L24 2Z"
              fill="#A9A9A9"
            />
            <path
              d="M24 2L29 32L17 43H2L24 2Z"
              fill="#F8F7F5"
            />
            <path
              d="M29 32L46 43H17L29 32Z"
              fill="#777777"
            />
          </svg>

          <span>STACKPRISMA</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <div className="nav-item" key={item.href}>
              <Link
                href={item.href}
                className={`nav-link ${
                  isActive(item.href) ? 'active' : ''
                }`}
              >
                {item.label}
                {item.dropdown && (
                  <ChevronDown size={13} strokeWidth={1.8} />
                )}
              </Link>

              {item.dropdown && (
                <div className="nav-dropdown">
                  <Link href="/insights">
                    All Articles
                    <ArrowUpRight size={14} />
                  </Link>
                  <Link href="/insights#categories">
                    Browse Categories
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="header-actions">
          <Link
            href="/insights#search"
            className="header-icon"
            aria-label="Search articles"
          >
            <Search size={20} strokeWidth={1.8} />
          </Link>

          <Link href="/contact" className="header-cta">
            Get Started
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              className={isActive(item.href) ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}

          <Link
            href="/contact"
            className="mobile-nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
            <ArrowUpRight size={17} />
          </Link>
        </nav>
      )}
    </header>
  )
}
