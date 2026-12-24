'use client'

import Link from 'next/link'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Boxes,
  Receipt,
  CalendarDays,
  Users,
  ContactRound,
  Truck,
} from 'lucide-react'
import { useLocale } from '@/components/providers/LocaleProvider'
import { formatSystemPrice } from '@/lib/pricing'

const products = [
  {
    slug: 'companycore',
    name: 'CompanyCore',
    price: 1299,
    category: 'INTEGRATED BUSINESS MANAGEMENT',
    description: 'Bring inventory, procurement, bookings, staff, customer relationships and financial operations together in one connected business system.',
    capabilities: ['Six connected departments', 'Unified roles and settings', 'Traceable record transfers'],
    icon: Building2,
  },
  {
    slug: 'assetnexus',
    name: 'AssetNexus',
    price: 449,
    category: 'INVENTORY & ASSET MANAGEMENT',
    description: 'Manage stock, equipment, purchasing, maintenance and resource costs from one organized workspace.',
    capabilities: ['Stock and locations', 'Asset custody', 'Maintenance and reorder planning'],
    icon: Boxes,
  },
  {
    slug: 'procurepro',
    name: 'ProcurePro',
    price: 349,
    category: 'PROCUREMENT & SUPPLIER MANAGEMENT',
    description: 'Control buying decisions, supplier quotations, approvals, purchase orders and deliveries.',
    capabilities: ['Quote comparison', 'Independent approvals', 'Orders and receiving'],
    icon: Truck,
  },
  {
    slug: 'scheduleone',
    name: 'ScheduleOne',
    price: 399,
    category: 'BOOKING & SERVICE MANAGEMENT',
    description: 'Organize customer records, bookings, service teams, delivery costs and job profitability.',
    capabilities: ['Booking calendar', 'Customer records', 'Service costs and profitability'],
    icon: CalendarDays,
  },
  {
    slug: 'staffco',
    name: 'StaffCo.',
    price: 349,
    category: 'STAFF & PAYROLL OPERATIONS',
    description: 'Manage employee records, attendance, leave, compensation, payroll preparation and payslips.',
    capabilities: ['Employee administration', 'Attendance and leave', 'Payroll recordkeeping'],
    icon: Users,
  },
  {
    slug: 'clientcore',
    name: 'ClientCore',
    price: 399,
    category: 'CLIENT RELATIONSHIPS & CUSTOMER EXPERIENCE',
    description: 'Manage customers, sales opportunities, human-led support, follow-ups and customer feedback.',
    capabilities: ['Customer directory', 'Sales and follow-ups', 'Human-led support and feedback'],
    icon: ContactRound,
  },
  {
    slug: 'billsledger',
    name: 'BillsLedger',
    price: 249,
    category: 'BILLING & FINANCIAL OPERATIONS',
    description: 'Prepare quotes and invoices, track payments and expenses, and manage supplier commitments and renewals.',
    capabilities: ['Quotes and invoices', 'Bills and expenses', 'Agreements and renewals'],
    icon: Receipt,
  },
]

const [featuredProduct, ...standaloneProducts] = products

function formatPrice(price: number, currency: string) {
  const usd = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)

  try {
    const formatted = formatSystemPrice(price, currency)

    if (!formatted.amount || /undefined|NaN/i.test(String(formatted.amount))) {
      return `${usd} (USD base)`
    }

    return formatted.isRegional
      ? formatted.amount
      : `${formatted.amount} (USD base)`
  } catch {
    return `${usd} (USD base)`
  }
}

export default function ProductsCatalogue() {
  const { currency } = useLocale()

  return (
    <main className="sp-products-page">
      <section className="sp-products-hero">
        <div className="sp-products-container">
          <div className="sp-products-breadcrumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <span>SYSTEMS</span>
          </div>

          <div className="sp-products-hero-grid">
            <div>
              <span className="sp-products-eyebrow">
                <i /> BUSINESS SOFTWARE
              </span>
              <h1>
                Build. Organize.
                <br />
                <em>Grow.</em>
              </h1>
            </div>

            <div className="sp-products-hero-aside">
              <p>
                Business software. Without the unnecessary complexity.
                Discover six specialist systems or CompanyCore, our
                integrated business management platform.
              </p>
              <a href="#systems" className="sp-products-scroll">
                EXPLORE THE SYSTEMS <ArrowDownRight size={16} />
              </a>
            </div>
          </div>

          <div className="sp-products-hero-foot">
            <span>7 BUSINESS MANAGEMENT SYSTEMS</span>
            <span>YOUR BUSINESS. YOUR DATA. YOUR CONTROL.</span>
          </div>
        </div>
      </section>

      <section className="sp-products-intro">
        <div className="sp-products-container sp-products-intro-grid">
          <span className="sp-products-section-index">
            FIND YOUR SYSTEM
          </span>
          <div>
            <h2>
              One clear place
              <br />
              <em>to get work done.</em>
            </h2>
            <p>
              Choose a focused system for a particular department or a
              single connected environment for all six. Personalize your
              workspace, control team access and export your business records.
            </p>
          </div>
        </div>
      </section>

      <section className="sp-products-list-section" id="systems">
        <div className="sp-products-container">
          <div className="sp-products-list-heading">
            <div>
              <span className="sp-products-section-index">
                THE COLLECTION
              </span>
              <h2>Explore the systems.</h2>
            </div>

            <span className="sp-products-list-count">
              <i /> SIX SPECIALIST SYSTEMS + COMPANYCORE
            </span>
          </div>

          <Link
            href="/products/companycore"
            className="product-card"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))',
              alignItems: 'stretch',
              marginBottom: 'clamp(24px, 4vw, 48px)',
            }}
          >
            <div
              className="product-image-wrap"
              style={{
                aspectRatio: '16 / 10',
                height: 'auto',
                minHeight: 0,
                background: '#e9eeef',
              }}
            >
              <img
                src="/images/products/companycore/homepage-hero.png"
                alt="CompanyCore integrated business dashboard"
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>

            <div
              className="product-card-body"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: 'clamp(24px, 4vw, 48px)',
              }}
            >
              <span className="product-icon">
                <Building2 size={22} />
              </span>
              <p style={{ fontSize: '0.75rem', letterSpacing: '0.08em', fontWeight: 700 }}>
                {featuredProduct.category}
              </p>
              <h3 style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}>
                CompanyCore
              </h3>
              <p><strong>One business. One connected workspace.</strong></p>
              <p>{featuredProduct.description}</p>
              <p>
                <strong>
                  Planned one-time licence: {formatPrice(featuredProduct.price, currency)}
                </strong>
              </p>
              <div className="product-card-footer" style={{ paddingInline: 0 }}>
                <span>EXPLORE COMPANYCORE</span>
                <span className="product-open-btn" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </div>
          </Link>

          <div className="sp-products-list">
            {standaloneProducts.map((product, index) => {
              const Icon = product.icon
              const displayedPrice = formatPrice(product.price, currency)

              return (
                <Link
                  href={`/products/${product.slug}`}
                  className="sp-product-row"
                  key={product.slug}
                  aria-label={`Explore ${product.name}, planned licence price ${displayedPrice}`}
                >
                  <span className="sp-product-row-number">
                    {String(index + 2).padStart(2, '0')}
                  </span>

                  <span className="sp-product-row-icon">
                    <Icon size={21} strokeWidth={1.5} />
                  </span>

                  <span className="sp-product-row-main">
                    <span className="sp-product-row-category">
                      {product.category}
                    </span>
                    <span className="sp-product-row-name">
                      {product.name}
                    </span>
                    <span className="sp-product-row-description">
                      {product.description}
                    </span>
                    <span className="sp-product-row-description">
                      <strong>Planned one-time licence: {displayedPrice}</strong>
                    </span>
                    <span className="sp-product-row-tags">
                      {product.capabilities.map((capability) => (
                        <span key={capability}>{capability}</span>
                      ))}
                    </span>
                  </span>

                  <span className="sp-product-row-action">
                    <span>EXPLORE SYSTEM</span>
                    <span className="sp-product-row-arrow">
                      <ArrowUpRight size={19} />
                    </span>
                  </span>
                </Link>
              )
            })}
          </div>

          <p className="sp-products-list-note">
            Planned one-time software licence prices exclude managed hosting,
            optional customization and additional services. Purchases and
            activation will open after launch preparations are complete.
          </p>
        </div>
      </section>

      <section className="sp-products-global">
        <div className="sp-products-container sp-products-global-inner">
          <div>
            <span className="sp-products-section-index">
              BUILT FOR MORE THAN ONE MARKET
            </span>
            <h2>
              Good systems
              <br />
              <em>travel well.</em>
            </h2>
          </div>

          <div className="sp-products-global-copy">
            <p>
              Your displayed price reflects the selected regional currency
              where available. Choose company branding and supported regional
              preferences within your workspace. Operating currency is set
              before financial records are created.
            </p>

            <Link href="/contact" className="sp-products-contact-link">
              TALK TO OUR TEAM <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="sp-products-final">
        <div className="sp-products-container sp-products-final-inner">
          <div>
            <span className="sp-products-eyebrow">
              <i /> HAVE A REQUIREMENT IN MIND?
            </span>
            <h2>
              Choose a system
              <br />
              <em>that fits.</em>
            </h2>
            <p>
              Compare the capabilities, pricing and actual product screenshots.
              For a business requirement beyond our ready-made systems,
              explore our custom software services.
            </p>
          </div>

          <Link href="/contact" className="sp-products-final-button">
            Discuss a Custom Project <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  )
}
