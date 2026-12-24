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
  Boxes,
  CalendarDays,
} from 'lucide-react'
import { useLocale } from '@/components/providers/LocaleProvider'
import { formatSystemPrice } from '@/lib/pricing'

const featuredProduct = {
  title: 'CompanyCore',
  slug: 'companycore',
  category: 'INTEGRATED BUSINESS MANAGEMENT',
  tagline: 'One business. One connected workspace.',
  description:
    'Bring inventory, procurement, bookings, staff, customer relationships and financial operations together in one connected business system.',
  price: 1299,
  image: '/images/products/companycore/homepage-hero.png',
}

const standaloneProducts = [
  {
    title: 'AssetNexus',
    slug: 'assetnexus',
    category: 'INVENTORY & ASSET MANAGEMENT',
    description:
      'Manage stock, equipment, purchasing, maintenance and resource costs from one organized workspace.',
    price: 449,
    image: '/images/products/assetnexus/homepage-hero.png',
    icon: Boxes,
  },
  {
    title: 'ScheduleOne',
    slug: 'scheduleone',
    category: 'BOOKING & SERVICE MANAGEMENT',
    description:
      'Organize customer records, bookings, service teams, delivery costs and job profitability.',
    price: 399,
    image: '/images/products/scheduleone/homepage-hero.png',
    icon: CalendarDays,
  },
]

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description:
      'Modern websites and web applications designed around your business requirements.',
  },
  {
    icon: BarChart3,
    title: 'Business Systems',
    description:
      'Management platforms, dashboards and workflow solutions for everyday operations.',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description:
      'Cloud-based infrastructure and deployment solutions for digital operations.',
  },
  {
    icon: Puzzle,
    title: 'Software Integrations',
    description:
      'Connect platforms and business tools to create more cohesive workflows.',
  },
]

const process = [
  {
    icon: Monitor,
    title: 'Explore the Systems',
    description:
      'Compare business systems, screenshots and features to find the right fit.',
  },
  {
    icon: FileText,
    title: 'Review the Licence',
    description:
      'Check supported capabilities, licence terms, hosting and optional services.',
  },
  {
    icon: ShieldCheck,
    title: 'Activate Your Workspace',
    description:
      'Once purchases open, complete checkout and follow the setup instructions.',
  },
  {
    icon: Rocket,
    title: 'Make It Your Own',
    description:
      'Set your branding and regional preferences, assign permissions and start managing your operations.',
  },
]

const reasons = [
  {
    icon: Gem,
    title: 'Purpose-Built Systems',
    description:
      'Focused software for everyday operations, with an integrated system for businesses that need more.',
  },
  {
    icon: Zap,
    title: 'Your Workspace, Your Way',
    description:
      'Set your company name, logo, sidebar theme and supported preferences whenever you need.',
  },
  {
    icon: ShieldCheck,
    title: 'Role-Specific Access',
    description:
      'Give authorized team members access to the tools and records relevant to their responsibilities.',
  },
  {
    icon: FileText,
    title: 'Control Your Records',
    description:
      'Manage your business information and export supported records in flexible formats.',
  },
]

function SectionEyebrow({
  children,
}: {
  children: ReactNode
}) {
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

    if (
      !formatted.amount ||
      /undefined|NaN/i.test(String(formatted.amount))
    ) {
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

      {/* HERO SECTION */}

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
          <Zap
            size={22}
            className="blue-icon"
            fill="currentColor"
          />

          <strong>
            Your business. Your data. Your control.
          </strong>

          <span>
            Personalize your workspace, manage access and
            retain control of your business records.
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

      {/* PREMIUM PRODUCT SHOWCASE */}

      <section
        className="home-products section-light"
        id="products"
      >
        <div className="products-heading">
          <div>
            <SectionEyebrow>
              Our Business Systems
            </SectionEyebrow>

            <h2>
              Software built for <em>better business.</em>
            </h2>

            <p>
              From specialized management tools to one
              fully connected business system. Find the
              right workspace for your operations.
            </p>
          </div>

          <Link
            href="/products"
            className="button button-dark"
          >
            <span>Explore All Seven Systems</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="sp-showcase">

          {/* COMPANYCORE FLAGSHIP */}

          <Link
            href={`/products/${featuredProduct.slug}`}
            className="sp-showcase-flagship"
          >
            <div className="sp-showcase-flagship-copy">
              <span className="sp-showcase-category">
                {featuredProduct.category}
              </span>

              <h3>{featuredProduct.title}</h3>

              <p className="sp-showcase-tagline">
                {featuredProduct.tagline}
              </p>

              <p className="sp-showcase-description">
                {featuredProduct.description}
              </p>

              <div className="sp-showcase-price">
                <small>Planned one-time licence</small>

                <strong>
                  {formatPrice(
                    featuredProduct.price,
                    currency
                  )}
                </strong>
              </div>

              <div className="sp-showcase-action">
                Explore CompanyCore
                <ArrowUpRight size={19} />
              </div>
            </div>

            <div className="sp-showcase-flagship-media">
              <img
                src={featuredProduct.image}
                alt="CompanyCore integrated business management dashboard"
                loading="lazy"
              />
            </div>
          </Link>

          {/* SPECIALIST PRODUCT CARDS */}

          <div className="sp-showcase-grid">
            {standaloneProducts.map((product) => {
              const Icon = product.icon

              return (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="sp-showcase-card"
                >
                  <div className="sp-showcase-card-media">
                    <img
                      src={product.image}
                      alt={`${product.title} dashboard`}
                      loading="lazy"
                    />
                  </div>

                  <div className="sp-showcase-card-content">
                    <div className="sp-showcase-card-header">
                      <span className="sp-showcase-icon">
                        <Icon
                          size={24}
                          strokeWidth={1.6}
                        />
                      </span>

                      <span className="sp-showcase-arrow">
                        <ArrowUpRight size={20} />
                      </span>
                    </div>

                    <span className="sp-showcase-category">
                      {product.category}
                    </span>

                    <h3>{product.title}</h3>

                    <p>{product.description}</p>

                    <div className="sp-showcase-card-footer">
                      <div className="sp-showcase-price">
                        <small>
                          Planned one-time licence
                        </small>

                        <strong>
                          {formatPrice(
                            product.price,
                            currency
                          )}
                        </strong>
                      </div>

                      <span className="sp-showcase-explore">
                        Explore system
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        <div className="sp-showcase-bottom">
          <p>
            Discover seven business management systems
            designed around different operational needs.
          </p>

          <Link
            href="/products"
            className="button button-dark"
          >
            View All Systems
            <ArrowRight size={16} />
          </Link>
        </div>

        <p className="products-note">
          One-time software licence prices exclude managed
          hosting, optional customization and additional
          services. Purchases will open after launch
          preparations are complete.
        </p>
      </section>

      {/* SERVICES SECTION */}

      <section
        className="home-services"
        id="services"
      >
        <div className="services-background" />
        <div className="services-accent-orbit" />

        <div className="services-copy">
          <SectionEyebrow>
            Custom Software & Technology
          </SectionEyebrow>

          <h2>
            Technology that moves your business
            <em> forward.</em>
          </h2>

          <p>
            Need something beyond our ready-made systems?
            We also design websites, web applications,
            connected platforms and custom software around
            your specific business requirements.
          </p>

          <Link
            href="/contact"
            className="button button-blue"
          >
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
                  <Icon
                    size={22}
                    strokeWidth={1.6}
                  />
                </span>

                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* PROCESS SECTION */}

      <section
        className="home-process section-light"
        id="process"
      >
        <div className="process-intro">
          <SectionEyebrow>
            How It Works
          </SectionEyebrow>

          <h2>
            Find your system.
            <br />
            <em>Make it yours.</em>
          </h2>

          <p>
            A straightforward path to your own business
            workspace. Preview our systems now; checkout
            and activation will be available when
            purchases open.
          </p>
        </div>

        <div className="process-steps">
          {process.map((step, index) => {
            const Icon = step.icon

            return (
              <div
                className="process-step"
                key={step.title}
              >
                <span className="process-number">
                  {index + 1}
                </span>

                <span className="process-icon">
                  <Icon
                    size={24}
                    strokeWidth={1.7}
                  />
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* BRAND VALUES */}

      <section className="home-reasons">
        <div className="reasons-intro">
          <SectionEyebrow>
            Why STACKPRISMA
          </SectionEyebrow>

          <h2>
            Your business. Your data.
            <br />
            <em>Your control.</em>
          </h2>

          <p>
            Manage your operations through role-specific
            workspaces, personalize your company environment
            and retain control of your business records
            with flexible data export options.
          </p>
        </div>

        <div className="reasons-grid">
          {reasons.map((reason) => {
            const Icon = reason.icon

            return (
              <div
                className="reason-item"
                key={reason.title}
              >
                <Icon
                  size={28}
                  strokeWidth={1.5}
                />

                <h3>{reason.title}</h3>

                <p>{reason.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}

      <section className="home-final-cta-wrap">
        <div className="home-final-cta">
          <div className="cta-background" />

          <div className="cta-content">
            <div>
              <h2>
                Give your business a better way to work.
              </h2>

              <p>
                Explore premium business software that
                helps you build, organize and grow.
              </p>
            </div>

            <Link
              href="/products"
              className="button button-blue"
            >
              <span>Explore Our Systems</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}
