
'use client'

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
  CalendarDays,
  Boxes,
} from 'lucide-react'
import { useLocale } from '@/components/providers/LocaleProvider'
import { formatSystemPrice } from '@/lib/pricing'

const featuredProduct = {
  title: 'CompanyCore',
  slug: 'companycore',
  category: 'INTEGRATED BUSINESS MANAGEMENT',
  tagline: 'One business. One connected workspace.',
  description:
    'Bring inventory, procurement, bookings, staff, customer relationships and financial operations together in a single connected business system, with one login and role-specific workspaces.',
  price: 1299,
  image: '/images/products/companycore/homepage-hero.png',
}

const standaloneProducts = [
  {
    category: 'INVENTORY & ASSET MANAGEMENT',
    title: 'AssetNexus',
    description:
      'Manage stock, equipment, purchasing, maintenance and resource costs from one organized workspace.',
    slug: 'assetnexus',
    price: 449,
    image: '/images/products/assetnexus/homepage-hero.png',
    icon: Boxes,
  },
  {
    category: 'BOOKING & SERVICE MANAGEMENT',
    title: 'ScheduleOne',
    description:
      'Organize customer records, bookings, service teams, delivery costs and job profitability.',
    slug: 'scheduleone',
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
      'Connect platforms, services and business tools to create more cohesive workflows.',
  },
]

const process = [
  {
    number: '1',
    icon: Monitor,
    title: 'Explore the Systems',
    description:
      'Compare the business systems, screenshots and features to find the right fit.',
  },
  {
    number: '2',
    icon: FileText,
    title: 'Review the Licence',
    description:
      'Check the included capabilities, licence terms, hosting arrangements and any optional services.',
  },
  {
    number: '3',
    icon: ShieldCheck,
    title: 'Activate Your Workspace',
    description:
      'Once purchases open, complete checkout and follow the setup instructions for your business workspace.',
  },
  {
    number: '4',
    icon: Rocket,
    title: 'Make It Your Own',
    description:
      'Set your branding and regional preferences, assign team permissions and start managing your operations.',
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
      'Give authorized team members access to the management tools and records relevant to their responsibilities.',
  },
  {
    icon: FileText,
    title: 'Control Your Records',
    description:
      'Manage your business information and export supported records in flexible formats.',
  },
]

function SectionEyebrow({ children }: { children: React.ReactNode }) {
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

        <div className="hero-content">
          <SectionEyebrow>
            Business Software <span className="eyebrow-dot">•</span> Custom Solutions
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

      </section>

      <section className="home-products section-light" id="products">
        <div className="products-heading">
          <div>
            <SectionEyebrow>Our Business Systems</SectionEyebrow>
            <h2>
              Software built for <em>better business.</em>
            </h2>
            <p>
              Choose a focused system for your everyday operations, or bring
              your departments together in CompanyCore.
            </p>
          </div>

          <Link href="/products" className="button button-dark">
            <span>Explore All Seven Systems</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="sp-showcase">
          <Link
            href={`/products/${featuredProduct.slug}`}
            className="sp-showcase-flagship"
          >
            <div className="sp-showcase-flagship-copy">
              <span className="sp-showcase-category">{featuredProduct.category}</span>
              <h3>{featuredProduct.title}</h3>
              <p className="sp-showcase-tagline">{featuredProduct.tagline}</p>
              <p className="sp-showcase-description">{featuredProduct.description}</p>
              <div className="sp-showcase-price">
                <small>Planned one-time licence</small>
                <strong>{formatPrice(featuredProduct.price, currency)}</strong>
              </div>
              <span className="sp-showcase-action">
                Explore CompanyCore <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </div>
            <div className="sp-showcase-flagship-media">
              <img
                src={featuredProduct.image}
                alt="CompanyCore business management dashboard"
              />
            </div>
          </Link>

          <div className="sp-showcase-grid">
            {standaloneProducts.map((product) => {
              const Icon = product.icon
              return (
                <Link
                  href={`/products/${product.slug}`}
                  className="sp-showcase-card"
                  key={product.slug}
                >
                  <div className="sp-showcase-card-media">
                    <img
                      src={product.image}
                      alt={`${product.title} management dashboard`}
                      loading="lazy"
                    />
                  </div>
                  <div className="sp-showcase-card-content">
                    <div className="sp-showcase-card-header">
                      <span className="sp-showcase-icon">
                        <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <span className="sp-showcase-arrow">
                        <ArrowUpRight size={19} aria-hidden="true" />
                      </span>
                    </div>
                    <span className="sp-showcase-category">{product.category}</span>
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>
                    <div className="sp-showcase-card-footer">
                      <div className="sp-showcase-price">
                        <small>Planned one-time licence</small>
                        <strong>{formatPrice(product.price, currency)}</strong>
                      </div>
                      <span className="sp-showcase-explore">Explore system</span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        <p className="products-note">
          Prices reflect planned one-time software licences. Hosting and optional services are separate. Checkout and activation are not yet open.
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
            websites, web applications, connected platforms and custom software
            around your specific business requirements.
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
          {process.map((step) => {
            const Icon = step.icon

            return (
              <div className="process-step" key={step.number}>
                <span className="process-number">
                  {step.number}
                </span>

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
              <h2>
                Give your business a better way to work.
              </h2>

              <p>
                Explore premium business software that helps you build, organize
                and grow. For a tailored solution, tell us what your business needs.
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
