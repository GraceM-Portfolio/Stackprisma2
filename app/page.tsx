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
  Layers3,
  Lock,
  History,
  Users,
} from 'lucide-react'

const products = [
  {
    number: '01',
    category: 'SSO PLUG-IN',
    title: 'SAML SSO Gateway',
    description: 'Okta, Azure AD & Google Workspace auth.',
    price: '$349',
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85',
    icon: Lock,
  },
  {
    number: '02',
    category: 'SAAS KIT',
    title: 'SaaS Boilerplate',
    description: 'Multi-tenant, billing, teams & audit logs.',
    price: '$599',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85',
    icon: Layers3,
  },
  {
    number: '03',
    category: 'COMPLIANCE',
    title: 'Audit Ledger Module',
    description: 'Tamper-resistant logs for security audits.',
    price: '$299',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=85',
    icon: History,
  },
  {
    number: '04',
    category: 'PORTAL SYSTEM',
    title: 'Client Portal Engine',
    description: 'Files, milestones, billing & client delivery.',
    price: '$649',
    image:
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=85',
    icon: Users,
  },
]

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Fast, scalable apps and custom platforms.',
  },
  {
    icon: BarChart3,
    title: 'Business Systems',
    description: 'Dashboards, CRMs and workflow tools.',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Secure, reliable cloud infrastructure.',
  },
  {
    icon: Puzzle,
    title: 'Integrations',
    description: 'Connect billing, auth, APIs and ops.',
  },
]

const process = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Share Your Vision',
    description: 'Tell us what you need.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Get a Plan',
    description: 'Receive a clear scope and quote.',
  },
  {
    number: '03',
    icon: Monitor,
    title: 'We Build',
    description: 'Watch your system take shape.',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch & Scale',
    description: 'Ship to production with confidence.',
  },
]

const reasons = [
  {
    icon: Gem,
    title: 'Production Quality',
    description: 'Clean, type-safe code built to ship.',
  },
  {
    icon: Zap,
    title: 'Fast Implementation',
    description: 'Save weeks of foundational setup.',
  },
  {
    icon: ShieldCheck,
    title: 'Built to Perform',
    description: 'Structured for security and scale.',
  },
  {
    icon: Headset,
    title: 'Direct Support',
    description: 'Real engineering help when needed.',
  },
]

const insights = [
  {
    category: 'ENTERPRISE TECH',
    title: 'Why B2B buyers ask for SSO early',
    description: 'How drop-in authentication helps close larger accounts.',
    slug: 'why-b2b-needs-sso',
  },
  {
    category: 'SAAS ARCHITECTURE',
    title: 'Skip months of boilerplate setup',
    description: 'What teams actually spend time rebuilding on every launch.',
    slug: 'cost-of-saas-boilerplate',
  },
  {
    category: 'COMPLIANCE',
    title: 'What makes audit logs audit-ready',
    description: 'Practical tracking for permissions, access and changes.',
    slug: 'preparing-logs-for-soc2',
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

export default function HomePage() {
  return (
    <div className="home-page">
      {/* HERO */}
      <section className="home-hero">
        <div className="hero-background" />
        <div className="hero-shade" />
        <div className="hero-accent-orbit" />

        <div className="hero-content">
          <SectionEyebrow>
            Digital Products <span className="eyebrow-dot">•</span> Custom Solutions
          </SectionEyebrow>

          <h1>
            Build. Organise.
            <br />
            <em>Grow.</em>
          </h1>

          <p className="hero-description">
            Commercial plug-ins, foundational systems, and custom engineering
            built to help teams ship faster and scale with less overhead.
          </p>

          <div className="hero-actions">
            <Link href="/products" className="button button-blue">
              <span>Shop Products</span>
              <ArrowRight size={17} />
            </Link>
            <Link href="/contact" className="button button-outline">
              <span>Start a Project</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="hero-delivery-card">
          <Zap size={23} className="blue-icon" />
          <strong>Fast Delivery</strong>
          <span>Ready-to-ship kits and clear build milestones.</span>
        </div>

        <div className="hero-bottom-note">
          DIGITAL PRODUCTS STUDIO <span>—</span> EST. 2026
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="home-products section-light">
        <div className="products-intro">
          <SectionEyebrow>Our Digital Products</SectionEyebrow>
          <h2>
            Essential
            <br />
            Tools for
            <br />
            Teams
          </h2>
          <p>
            High-utility plug-ins and core systems designed to save serious
            engineering time.
          </p>
          <Link href="/products" className="button button-dark">
            Browse All Products <ArrowRight size={16} />
          </Link>
        </div>

        <div className="product-grid">
          {products.map((product) => {
            const Icon = product.icon

            return (
              <Link
                href={`/products/${product.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className="product-card"
                key={product.number}
              >
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.title} />
                  <span className="product-category">{product.category}</span>
                  <span className="product-number">{product.number}</span>
                </div>

                <div className="product-card-content">
                  <div>
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>
                  </div>
                  <span className="product-card-icon">
                    <Icon size={17} />
                  </span>
                </div>

                <div className="product-card-footer">
                  <span className="product-price">{product.price}</span>
                  <ArrowUpRight size={17} />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* SERVICES */}
      <section className="home-services">
        <div className="services-background" />

        <div className="services-copy">
          <SectionEyebrow>Custom Services</SectionEyebrow>
          <h2>
            Turn Your Ideas
            <br />
            Into <em>Reality.</em>
          </h2>
          <p>
            From websites and web applications to business systems, we build
            scalable, high-performance solutions tailored to your needs.
          </p>
          <Link href="/contact" className="button button-blue">
            Discuss Your Project <ArrowRight size={17} />
          </Link>
        </div>

        <div className="services-list">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <Link href="/contact" className="service-item" key={service.title}>
                <span className="service-icon">
                  <Icon size={25} strokeWidth={1.5} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ArrowUpRight className="service-arrow" size={16} />
              </Link>
            )
          })}
        </div>
      </section>

      {/* PROCESS */}
      <section className="home-process section-light">
        <div className="process-intro">
          <SectionEyebrow>How It Works</SectionEyebrow>
          <h2>
            A Simple
            <br />
            Process
          </h2>
          <p>Get from idea to launch with clarity and confidence.</p>
        </div>

        <div className="process-steps">
          {process.map((step) => {
            const Icon = step.icon

            return (
              <div className="process-step" key={step.number}>
                <span className="process-number">{step.number}</span>
                <span className="process-icon">
                  <Icon size={23} strokeWidth={1.7} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* WHY STACKPRISMA */}
      <section className="home-reasons">
        <div className="reasons-intro">
          <SectionEyebrow>Why STACKPRISMA</SectionEyebrow>
          <h2>
            Quality. Performance.
            <br />
            <em>Reliability.</em>
          </h2>
          <p>Modern technologies. Clean execution. Solutions that work.</p>
        </div>

        <div className="reasons-grid">
          {reasons.map((reason) => {
            const Icon = reason.icon

            return (
              <div className="reason-item" key={reason.title}>
                <Icon size={30} strokeWidth={1.5} />
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="home-insights section-light">
        <div className="insights-heading">
          <div>
            <SectionEyebrow>Ideas & Perspectives</SectionEyebrow>
            <h2>Insights for what&apos;s next.</h2>
          </div>
          <Link href="/insights" className="text-link">
            Explore Insights <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="insights-grid">
          {insights.map((article, index) => (
            <Link
              href={`/insights/${article.slug}`}
              className="insight-card"
              key={article.slug}
            >
              <span className="insight-number">0{index + 1}</span>
              <span className="insight-category">{article.category}</span>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <span className="insight-read">
                Read Article <ArrowUpRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="home-final-cta">
        <div className="cta-background" />
        <div className="cta-content">
          <div>
            <span className="cta-eyebrow">HAVE A PROJECT IN MIND?</span>
            <h2>Ready to start your next project?</h2>
            <p>Let&apos;s build something exceptional together.</p>
          </div>

          <Link href="/contact" className="button button-blue">
            Get in Touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
