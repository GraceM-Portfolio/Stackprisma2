import Link from 'next/link'
import {
  ArrowRight,
  ShoppingBag,
  ShoppingCart,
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
} from 'lucide-react'

const products = [
  {
    category: 'SSO Plug-in',
    title: 'SAML SSO & Auth Gateway',
    description: 'Okta, Azure AD & Google Workspace SSO.',
    price: '$349',
    slug: 'saml-sso-auth-gateway',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85',
  },
  {
    category: 'SaaS Kit',
    title: 'Production SaaS Boilerplate',
    description: 'Multi-tenant, billing, teams & RBAC.',
    price: '$599',
    slug: 'production-saas-boilerplate',
    image:
      'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1000&q=85',
  },
  {
    category: 'Compliance',
    title: 'Compliance Audit Ledger',
    description: 'Tamper-resistant logs for SOC 2 audits.',
    price: '$299',
    slug: 'compliance-audit-ledger',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85',
  },
  {
    category: 'Portal System',
    title: 'Client Portal & Engine',
    description: 'Files, milestones, billing & delivery.',
    price: '$649',
    slug: 'client-portal-engine',
    image:
      'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85',
  },
]

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Modern, fast and scalable web applications.',
  },
  {
    icon: BarChart3,
    title: 'Business Systems',
    description: 'Dashboards, CRMs and workflow tools.',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Secure and reliable cloud infrastructure.',
  },
  {
    icon: Puzzle,
    title: 'Integrations',
    description: 'Connect your tools and streamline operations.',
  },
]

const process = [
  {
    number: '1',
    icon: MessageCircle,
    title: 'Share Your Vision',
    description: 'Tell us what you need.',
  },
  {
    number: '2',
    icon: FileText,
    title: 'Get a Plan',
    description: 'Receive a tailored proposal.',
  },
  {
    number: '3',
    icon: Monitor,
    title: 'We Build',
    description: 'Watch your idea come to life.',
  },
  {
    number: '4',
    icon: Rocket,
    title: 'Launch & Grow',
    description: 'Start using your solution.',
  },
]

const reasons = [
  {
    icon: Gem,
    title: 'Premium Quality',
    description: 'Build exceptional digital experiences.',
  },
  {
    icon: Zap,
    title: 'On-Time Delivery',
    description: 'Meet your deadlines.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Partner',
    description: 'Your success is our priority.',
  },
  {
    icon: Headset,
    title: 'Dedicated Support',
    description: "We're here when you need us.",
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
            Premium digital products and expert development services to help you
            work smarter, create better and scale faster.
          </p>

          <div className="hero-actions">
            <Link href="/products" className="button button-blue">
              <ShoppingBag size={16} />
              <span>Shop Products</span>
              <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="button button-outline">
              <span>Start a Project</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="hero-delivery-card">
          <Zap size={22} className="blue-icon" fill="currentColor" />
          <strong>Fast Delivery</strong>
          <span>Get your products instantly.</span>
        </div>

        {/* Bottom curved wave transition into light section */}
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
            Four production-ready systems to kickstart your next project.
          </p>
          <Link href="/products" className="button button-dark">
            <span>Browse All Products</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <Link
              href={`/products/${product.slug}`}
              className="product-card"
              key={product.slug}
            >
              <div className="product-image-wrap">
                <img src={product.image} alt={product.title} />
                <span className="product-category">{product.category}</span>
              </div>

              <div className="product-card-body">
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </div>

              <div className="product-card-footer">
                <span className="product-price">{product.price}</span>
                <span className="product-cart-btn" aria-hidden="true">
                  <ShoppingCart size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="home-services">
        <div className="services-background" />
        <div className="services-accent-orbit" />

        <div className="services-copy">
          <SectionEyebrow>Custom Services</SectionEyebrow>
          <h2>
            Turn Your Ideas
            <br />
            Into <em>Reality.</em>
          </h2>
          <p>
            From websites and web apps to business systems, we build scalable,
            high-performance solutions tailored to your needs.
          </p>
          <Link href="/contact" className="button button-blue">
            <span>Discuss Your Project</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="services-list">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <Link href="/contact" className="service-item" key={service.title}>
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
                  <Icon size={24} strokeWidth={1.7} />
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
          <p>Modern technologies. Clean code. On-time delivery.</p>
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

      {/* FINAL CTA */}
      <section className="home-final-cta-wrap">
        <div className="home-final-cta">
          <div className="cta-background" />
          <div className="cta-content">
            <div>
              <h2>Ready to start your next project?</h2>
              <p>Let&apos;s build something exceptional together.</p>
            </div>

            <Link href="/contact" className="button button-blue">
              <span>Get in Touch</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
