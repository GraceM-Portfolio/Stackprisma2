
'use client'

import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  BarChart3,
  Cloud,
  Puzzle,
  MessageCircle,
  FileText,
  Monitor,
  Rocket,
  Gem,
  Zap,
  ShieldCheck,
  Headset,
  Building2,
  Receipt,
  FolderKanban,
  Boxes,
  Truck,
} from 'lucide-react'
import { useLocale } from '@/components/providers/LocaleProvider'

const products = [
  {
    number: '01',
    category: 'COMPANY & PEOPLE MANAGEMENT',
    title: 'CompanyPro',
    description:
      'Manage client relationships, employee records and everyday company administration in one organised system.',
    slug: 'companypro',
    price: 269,
    image:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=85',
    icon: Building2,
  },
  {
    number: '02',
    category: 'INVENTORY & PROFIT MANAGEMENT',
    title: 'StockPilot',
    description:
      'Track products, stock movements, suppliers, purchasing activity and inventory performance.',
    slug: 'stockpilot',
    price: 349,
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85',
    icon: Boxes,
  },
  {
    number: '03',
    category: 'BILLING & FINANCIAL MANAGEMENT',
    title: 'BillFlow',
    description:
      'Organise quotes, invoices, payments, expenses and outstanding business bills.',
    slug: 'billflow',
    price: 219,
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85',
    icon: Receipt,
  },
  {
    number: '04',
    category: 'PROJECT & CLIENT DELIVERY',
    title: 'ProjectDesk',
    description:
      'Coordinate projects, tasks, deadlines, team responsibilities and client deliverables.',
    slug: 'projectdesk',
    price: 299,
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85',
    icon: FolderKanban,
  },
  {
    number: '05',
    category: 'PROCUREMENT & SUPPLIERS',
    title: 'ProcurePro',
    description:
      'Structure purchase requests, supplier records, approval workflows and purchase orders.',
    slug: 'procurepro',
    price: 299,
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85',
    icon: Truck,
  },
]

const regionalPrices: Record<string, Record<number, number>> = {
  KES: { 219: 28500, 269: 34900, 299: 38900, 349: 45500 },
  NGN: { 219: 305000, 269: 379000, 299: 419000, 349: 489000 },
  ZAR: { 219: 3899, 269: 4799, 299: 5299, 349: 6199 },
  GHS: { 219: 2699, 269: 3199, 299: 3599, 349: 4199 },
  UGX: { 219: 929000, 269: 1129000, 299: 1259000, 349: 1469000 },
  TZS: { 219: 599000, 269: 729000, 299: 819000, 349: 949000 },
  GBP: { 219: 179, 269: 219, 299: 239, 349: 279 },
  EUR: { 219: 209, 269: 249, 299: 279, 349: 329 },
  CAD: { 219: 319, 269: 389, 299: 439, 349: 509 },
  AUD: { 219: 349, 269: 419, 299: 469, 349: 549 },
  AED: { 219: 799, 269: 999, 299: 1099, 349: 1299 },
  SGD: { 219: 289, 269: 359, 299: 399, 349: 459 },
}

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
    icon: MessageCircle,
    title: 'Share Your Needs',
    description:
      'Tell us about your business, requirements and what you want to achieve.',
  },
  {
    number: '2',
    icon: FileText,
    title: 'Review the Scope',
    description:
      'We discuss the right system, included configuration and any additional requirements.',
  },
  {
    number: '3',
    icon: Monitor,
    title: 'Agree & Build',
    description:
      'Once the scope, price and commitment fee are agreed, work begins.',
  },
  {
    number: '4',
    icon: Rocket,
    title: 'Receive & Launch',
    description:
      'Your completed project is handed over with the agreed documentation and guidance.',
  },
]

const reasons = [
  {
    icon: Gem,
    title: 'Practical Foundations',
    description:
      'Start with an established system rather than building every workflow from scratch.',
  },
  {
    icon: Zap,
    title: 'Configured Around You',
    description:
      'Adapt agreed features, branding and workflows to your business requirements.',
  },
  {
    icon: ShieldCheck,
    title: 'Purposeful Engineering',
    description:
      'Solutions shaped around practical business needs and clearly defined scope.',
  },
  {
    icon: Headset,
    title: 'Clear Handover',
    description:
      'Receive your agreed project deliverables and guidance for getting started.',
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
  const regionalPrice = regionalPrices[currency]?.[price]

  if (regionalPrice !== undefined) {
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(regionalPrice)
  }

  if (currency === 'USD') {
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price)
  }

  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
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
            Business Systems <span className="eyebrow-dot">•</span> Custom Software
          </SectionEyebrow>

          <h1>
            Build. Organise.
            <br />
            <em>Grow.</em>
          </h1>

          <p className="hero-description">
            Business management systems and custom software designed to
            bring structure to your operations, connect your workflows
            and help your business move forward.
          </p>

          <div className="hero-actions">
            <Link href="/products" className="button button-blue">
              <span>Explore Our Systems</span>
              <ArrowRight size={16} />
            </Link>

            <Link href="/contact" className="button button-outline">
              <span>Discuss a Project</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="hero-delivery-card">
          <Zap size={22} className="blue-icon" fill="currentColor" />
          <strong>Built Around Your Requirements</strong>
          <span>
            Start with an established system or discuss a custom software project.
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
              Explore five management systems designed around different
              areas of business operations. Each has a defined standard
              package, with room to discuss additional requirements.
            </p>
          </div>

          <Link href="/products" className="button button-dark">
            <span>Explore All Systems</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="product-grid">
          {products.map((product) => {
            const Icon = product.icon

            return (
              <Link
                href={`/products/${product.slug}`}
                className="product-card"
                key={product.slug}
              >
                <div className="product-image-wrap">
                  <img
                    src={product.image}
                    alt={`${product.title} business management system`}
                    loading="lazy"
                  />

                  <span className="product-category">
                    {product.category}
                  </span>

                  <span className="product-number">
                    {product.number}
                  </span>
                </div>

                <div className="product-card-body">
                  <span className="product-icon">
                    <Icon size={18} strokeWidth={1.7} />
                  </span>

                  <h3>{product.title}</h3>
                  <p>{product.description}</p>

                  <p>
                    <strong>
                      Standard price: {formatPrice(product.price, currency)}
                    </strong>
                  </p>
                </div>

                <div className="product-card-footer">
                  <span>EXPLORE SYSTEM</span>

                  <span
                    className="product-open-btn"
                    aria-hidden="true"
                  >
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        <p className="products-note">
          Standard pricing includes the system, initial setup and basic
          customisation of existing features. Additional modules,
          substantial changes and requirements outside the standard
          package are scoped and quoted separately.
        </p>
      </section>

      <section className="home-services">
        <div className="services-background" />
        <div className="services-accent-orbit" />

        <div className="services-copy">
          <SectionEyebrow>Custom Software & Technology</SectionEyebrow>

          <h2>
            Technology that moves your business <em>forward.</em>
          </h2>

          <p>
            Not every business requirement fits an existing system.
            We also work on websites, web applications, connected
            platforms and custom software shaped around specific
            operational needs.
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

      <section className="home-process section-light">
        <div className="process-intro">
          <SectionEyebrow>How It Works</SectionEyebrow>

          <h2>
            From first conversation
            <br />
            to <em>project handover.</em>
          </h2>

          <p>
            Every project begins with understanding what you need.
            We agree on the scope and price before work begins.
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
            Built with purpose.
            <br />
            <em>Delivered with care.</em>
          </h2>

          <p>
            Thoughtful software, practical business systems and
            a clear approach to project delivery.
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
                Tell us what you want to build, organise or improve.
                Let's establish the right starting point.
              </p>
            </div>

            <Link href="/contact" className="button button-blue">
              <span>Start Your Project Today</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
