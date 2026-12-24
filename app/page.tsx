'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  BarChart3,
  Cloud,
  Puzzle,
  FileText,
  Monitor,
  Rocket,
  Gem,
  Zap,
  ShieldCheck,
  Building2,
  Receipt,
  CalendarDays,
  Users,
  ContactRound,
  Boxes,
  Truck,
} from 'lucide-react'
import { useLocale } from '@/components/providers/LocaleProvider'
import { formatSystemPrice } from '@/lib/pricing'

const products = [
  {
    title: 'CompanyCore',
    slug: 'companycore',
    category: 'INTEGRATED BUSINESS MANAGEMENT',
    description: 'Bring inventory, procurement, bookings, staff, customer relationships and financial operations together in one connected business system.',
    price: 1299,
    icon: Building2,
  },
  {
    title: 'AssetNexus',
    slug: 'assetnexus',
    category: 'INVENTORY & ASSET MANAGEMENT',
    description: 'Manage stock, equipment, purchasing, maintenance and resource costs from one organized workspace.',
    price: 449,
    icon: Boxes,
  },
  {
    title: 'ProcurePro',
    slug: 'procurepro',
    category: 'PROCUREMENT & SUPPLIER MANAGEMENT',
    description: 'Control buying decisions, supplier quotations, approvals, purchase orders and deliveries.',
    price: 349,
    icon: Truck,
  },
  {
    title: 'ScheduleOne',
    slug: 'scheduleone',
    category: 'BOOKING & SERVICE MANAGEMENT',
    description: 'Organize customer records, bookings, service teams, delivery costs and job profitability.',
    price: 399,
    icon: CalendarDays,
  },
  {
    title: 'StaffCo.',
    slug: 'staffco',
    category: 'STAFF & PAYROLL OPERATIONS',
    description: 'Manage employee records, attendance, leave, compensation, payroll preparation and payslips.',
    price: 349,
    icon: Users,
  },
  {
    title: 'ClientCore',
    slug: 'clientcore',
    category: 'CLIENT RELATIONSHIPS & CUSTOMER EXPERIENCE',
    description: 'Manage customers, sales opportunities, human-led support, follow-ups and customer feedback.',
    price: 399,
    icon: ContactRound,
  },
  {
    title: 'BillsLedger',
    slug: 'billsledger',
    category: 'BILLING & FINANCIAL OPERATIONS',
    description: 'Prepare quotes and invoices, track payments and expenses, and manage supplier commitments and renewals.',
    price: 249,
    icon: Receipt,
  },
]

const [featuredProduct, ...standaloneProducts] = products

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Modern websites and web applications designed around your business requirements.',
  },
  {
    icon: BarChart3,
    title: 'Business Systems',
    description: 'Management platforms, dashboards and workflow solutions for everyday operations.',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Cloud-based infrastructure and deployment solutions for digital operations.',
  },
  {
    icon: Puzzle,
    title: 'Software Integrations',
    description: 'Connect platforms and business tools to create more cohesive workflows.',
  },
]

const process = [
  {
    icon: Monitor,
    title: 'Explore the Systems',
    description: 'Compare business systems, screenshots and features to find the right fit.',
  },
  {
    icon: FileText,
    title: 'Review the Licence',
    description: 'Check supported capabilities, licence terms, hosting and optional services.',
  },
  {
    icon: ShieldCheck,
    title: 'Activate Your Workspace',
    description: 'Once purchases open, complete checkout and follow the setup instructions.',
  },
  {
    icon: Rocket,
    title: 'Make It Your Own',
    description: 'Set your branding and regional preferences, assign permissions and start managing your operations.',
  },
]

const reasons = [
  {
    icon: Gem,
    title: 'Purpose-Built Systems',
    description: 'Focused software for everyday operations, with an integrated system for businesses that need more.',
  },
  {
    icon: Zap,
    title: 'Your Workspace, Your Way',
    description: 'Set your company name, logo, sidebar theme and supported preferences whenever you need.',
  },
  {
    icon: ShieldCheck,
    title: 'Role-Specific Access',
    description: 'Give authorized team members access to the tools and records relevant to their responsibilities.',
  },
  {
    icon: FileText,
    title: 'Control Your Records',
    description: 'Manage your business information and export supported records in flexible formats.',
  },
]

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="section-eyebrow">
      <span>{children}</span>
      <span className="eyebrow-line" />
    </div>
  )
}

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

export default function HomePage() {
  const { currency } = useLocale()

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-background" />
        <div className="hero-shade" />
        <div className="hero-accent-orbit" />

        <div className="hero-content">
          <SectionEyebrow>
            Business Software
            <span className="eyebrow-dot"> • </span>
            Custom Solutions
          </SectionEyebrow>

          <h1>
            Build. Organize.
            <br />
            <em>Grow.</em>
          </h1>

          <p className="hero-description">
            Business software. Without the unnecessary complexity.
            Premium business management systems designed to bring clarity,
            structure and control to the way businesses operate.
          </p>

          <div className="hero-actions">
            <Link href="/products" className="button button-blue">
              <span>Explore Our Systems</span>
              <ArrowRight size={16} />
            </Link>

            <Link href="/contact" className="button button-outline">
              <span>Start Your Project Today</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="hero-delivery-card">
          <Zap size={22} className="blue-icon" fill="currentColor" />
          <strong>Your business. Your data. Your control.</strong>
          <span>
            Personalize your workspace, manage access and retain control
            of your business records.
          </span>
        </div>

        <svg
          className="hero-wave"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,45 Q360,5 720,42 T1440,35 L1440,70 L0,70 Z"
            fill="var(--white)"
          />
        </svg>
      </section>

      <section className="home-products section-light" id="products">
        <div className="products-heading">
          <div>
            <SectionEyebrow>Our Business Systems</SectionEyebrow>
            <h2>
              Structure for <em>better business.</em>
            </h2>
            <p>
              Choose one of six specialist management systems, or run
              your operations in CompanyCore, our integrated flagship.
              Every system is designed for clear workflows, practical
              team access and self-service personalization.
            </p>
          </div>

          <Link href="/products" className="button button-dark">
            <span>Explore All Systems</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <Link
          href="/products/companycore"
          className="product-card"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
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
              backgroundColor: '#e9eeef',
            }}
          >
            <img
              src="/images/products/companycore/homepage-hero.png"
              alt="CompanyCore integrated business management dashboard"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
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
              <Building2 size={22} strokeWidth={1.7} />
            </span>

            <p style={{ fontSize: '0.75rem', fontWeight: 700 }}>
              {featuredProduct.category}
            </p>

            <h3 style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}>
              CompanyCore
            </h3>

            <p>
              <strong>One business. One connected workspace.</strong>
            </p>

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

        <div className="product-grid">
          {standaloneProducts.map((product) => {
            const Icon = product.icon

            return (
              <Link
                href={`/products/${product.slug}`}
                className="product-card"
                key={product.slug}
              >
                <div className="product-image-wrap">
                  <img
                    src={`/images/products/${product.slug}/homepage-hero.png`}
                    alt={`${product.title} business management system`}
                    loading="lazy"
                    style={{
                      objectFit: 'contain',
                      backgroundColor: '#e9eeef',
                    }}
                  />
                </div>

                <div className="product-card-body">
                  <span className="product-icon">
                    <Icon size={18} strokeWidth={1.7} />
                  </span>

                  <p style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                    {product.category}
                  </p>

                  <h3>{product.title}</h3>
                  <p>{product.description}</p>

                  <p>
                    <strong>
                      Planned one-time licence: {formatPrice(product.price, currency)}
                    </strong>
                  </p>
                </div>

                <div className="product-card-footer">
                  <span>EXPLORE SYSTEM</span>
                  <span className="product-open-btn" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        <p className="products-note">
          One-time software licence prices are shown for the planned launch.
          Managed hosting, optional customization and additional services
          are separate. Purchases and activation will open after launch
          preparations are complete.
        </p>
      </section>

      <section className="home-services" id="services">
        <div className="services-background" />
        <div className="services-accent-orbit" />

        <div className="services-copy">
          <SectionEyebrow>Custom Software & Technology</SectionEyebrow>

          <h2>
            Technology that moves your business <em>forward.</em>
          </h2>

          <p>
            Need something beyond our ready-made systems? We also design
            websites, web applications, connected platforms and custom
            software around your specific business requirements.
          </p>

          <Link href="/contact" className="button button-blue">
            <span>Start Your Project Today</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="services-list">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <Link
                href="/contact"
                className="service-item"
                key={service.title}
              >
                <span className="service-icon">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="home-process section-light" id="process">
        <div className="process-intro">
          <SectionEyebrow>How It Works</SectionEyebrow>

          <h2>
            Find your system.
            <br />
            <em>Make it yours.</em>
          </h2>

          <p>
            A straightforward path to your own business workspace.
            Preview our systems now; checkout and activation will be
            available when purchases open.
          </p>
        </div>

        <div className="process-steps">
          {process.map((step, index) => {
            const Icon = step.icon

            return (
              <div className="process-step" key={step.title}>
                <span className="process-number">{index + 1}</span>

                <span className="process-icon">
                  <Icon size={24} strokeWidth={1.7} />
                </span>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="home-reasons">
        <div className="reasons-intro">
          <SectionEyebrow>Why STACKPRISMA</SectionEyebrow>

          <h2>
            Your business. Your data.
            <br />
            <em>Your control.</em>
          </h2>

          <p>
            Manage your operations through role-specific workspaces,
            personalize your company environment and retain control of
            your business records with flexible data export options.
          </p>
        </div>

        <div className="reasons-grid">
          {reasons.map((reason) => {
            const Icon = reason.icon

            return (
              <div className="reason-item" key={reason.title}>
                <Icon size={28} strokeWidth={1.5} />
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="home-final-cta-wrap">
        <div className="home-final-cta">
          <div className="cta-background" />

          <div className="cta-content">
            <div>
              <h2>Give your business a better way to work.</h2>
              <p>
                Explore premium business software that helps you build,
                organize and grow.
              </p>
            </div>

            <Link href="/products" className="button button-blue">
              <span>Explore Our Systems</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
