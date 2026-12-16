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
  ChartNoAxesCombined,
  Lock,
  History,
  Users,
} from 'lucide-react'

// Realistic, high-converting B2B products in the $299 - $649 sweet spot
const products = [
  {
    number: '01',
    category: 'ENTERPRISE PLUG-IN • $349',
    title: 'SAML SSO & Auth Gateway',
    description: 'Plug-and-play Okta, Azure AD & Google Workspace SSO with RBAC. SOC 2 ready.',
    badge: 'Best Seller',
    price: '$349',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85',
    icon: Lock,
    benefits: ['Drop-in Next.js / Node', 'RBAC & Session Audits', 'Commercial License']
  },
  {
    number: '02',
    category: 'FULL SAAS ARCHITECTURE • $599',
    title: 'Production SaaS Boilerplate',
    description: 'Multi-tenant foundation with Stripe billing, teams, audit trails & workspace UI.',
    badge: 'Popular',
    price: '$599',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85',
    icon: Layers3,
    benefits: ['Save 100+ Dev Hours', 'Multi-tenant RBAC', 'TypeScript & Next.js']
  },
  {
    number: '03',
    category: 'COMPLIANCE PLUG-IN • $299',
    title: 'Compliance Audit Ledger',
    description: 'Tamper-resistant audit trails & activity logging for B2B security audits.',
    badge: 'Security',
    price: '$299',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=85',
    icon: History,
    benefits: ['SOC 2 / HIPAA Ready', 'Exportable Logs', 'Real-time Event Hook']
  },
  {
    number: '04',
    category: 'COMPLETE PLATFORM • $649',
    title: 'Client Portal & Project Engine',
    description: 'White-label workspace for agency delivery, shared files, invoicing & client sign-off.',
    badge: 'Complete System',
    price: '$649',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=85',
    icon: Users,
    benefits: ['Stripe & Contract Sync', 'Team Collaborator Seats', 'Full Source Code']
  },
]

const services = [
  {
    icon: Code2,
    title: 'Custom Product Development',
    description: 'Turn your MVP or internal tool into a fast, scalable, production-grade application.',
  },
  {
    icon: BarChart3,
    title: 'B2B & Enterprise Systems',
    description: 'Custom dashboards, CRM workflows, billing pipelines, and internal tools.',
  },
  {
    icon: Cloud,
    title: 'Cloud Architecture & DevOps',
    description: 'Secure AWS/Vercel setups, CI/CD pipelines, and database optimization.',
  },
  {
    icon: Puzzle,
    title: 'Enterprise Integrations',
    description: 'Connect internal tools, payment gateways, and third-party APIs seamlessly.',
  },
]

const process = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Scope & Architecture',
    description: 'Define technical requirements, data models, and milestones.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Clear Execution Plan',
    description: 'Transparent pricing, sprint deliverables, and fixed scope.',
  },
  {
    number: '03',
    icon: Monitor,
    title: 'Iterative Engineering',
    description: 'Frequent builds, live staging reviews, and clean source code.',
  },
  {
    number: '04',
    icon: LaunchAndHandoff,
    title: 'Deployment & Support',
    description: 'Launch with confidence and 30 days of post-launch care.',
  },
]

function LaunchAndHandoff(props: any) {
  return <Rocket {...props} />
}

const reasons = [
  {
    icon: Gem,
    title: 'Production-Grade Quality',
    description: 'Clean, type-safe, tested code built to modern engineering standards.',
  },
  {
    icon: Zap,
    title: 'Speed to Market',
    description: 'Skip months of foundational boilerplate and ship to customers in days.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise-Ready Security',
    description: 'Built with compliance, RBAC, and data best practices from day one.',
  },
  {
    icon: Headset,
    title: 'Dedicated Developer Support',
    description: 'Direct Slack communication and clear technical documentation.',
  },
]

const insights = [
  {
    category: 'ENTERPRISE TECH',
    title: 'Why B2B Startups Need SAML SSO Before Closing Enterprise Deals',
    description: 'How pre-built authentication gateways unlock five-figure corporate contracts.',
    slug: 'why-b2b-needs-sso',
  },
  {
    category: 'SAAS ARCHITECTURE',
    title: 'The Real Cost of Building SaaS Boilerplate from Scratch',
    description: 'Breaking down dev hours on auth, billing, and teams vs. off-the-shelf solutions.',
    slug: 'cost-of-saas-boilerplate',
  },
  {
    category: 'COMPLIANCE',
    title: 'What Auditors Look for in Your System Activity and Audit Logs',
    description: 'A practical checklist for preparing your database and workflows for SOC 2.',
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
    <main className="home-page">
      {/* HERO */}
      <section className="home-hero">
        <div className="hero-background" />
        <div className="hero-shade" />
        <div className="hero-accent-orbit" />

        <div className="hero-content">
          <SectionEyebrow>Production Ready Products <span className="eyebrow-dot">•</span> Custom Development</SectionEyebrow>

          <h1>
            Build. Organise.
            <br />
            <em>Grow.</em>
          </h1>

          <p className="hero-description">
            Commercial-grade software kits, enterprise plug-ins, and dedicated engineering services to help technical teams ship faster and save weeks of custom development.
          </p>

          <div className="hero-actions">
            <Link href="/products" className="button button-blue">
              <span>Explore Products</span>
              <ArrowRight size={17} />
            </Link>
            <Link href="/contact" className="button button-outline">
              <span>Talk to an Architect</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="hero-delivery-card">
          <Zap size={23} className="blue-icon" />
          <strong>Save 100+ Dev Hours</strong>
          <span>Battle-tested code, commercial licensing, and priority developer support.</span>
        </div>

        <div className="hero-bottom-note">
          STACKPRISMA B2B SOFTWARE STUDIO <span>—</span> EST. 2026
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="home-products section-light">
        <div className="products-intro">
          <SectionEyebrow>Commercial Code & Systems</SectionEyebrow>
          <h2>
            Production
            <br />
            Kits for
            <br />
            Dev Teams
          </h2>
          <p>
            Drop-in enterprise plug-ins and foundational platforms built with clean, type-safe code to accelerate your roadmap.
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
                href={`/products/${product.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="product-card"
                key={product.number}
              >
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.title} />
                  <span className="product-category">{product.category}</span>
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                  <span className="product-number">{product.number}</span>
                </div>

                <div className="product-card-content">
                  <div>
                    <div className="product-card-header-row">
                      <h3>{product.title}</h3>
                      <span className="product-price">{product.price}</span>
                    </div>
                    <p>{product.description}</p>
                    
                    <ul className="product-bullets">
                      {product.benefits.map((b) => (
                        <li key={b}>✔ {b}</li>
                      ))}
                    </ul>
                  </div>
                  <span className="product-card-icon">
                    <Icon size={17} />
                  </span>
                </div>

                <div className="product-card-footer">
                  <span>View Technical Specs</span>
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
          <SectionEyebrow>Custom Solutions</SectionEyebrow>
          <h2>
            Turn Your Ideas
            <br />
            Into <em>Reality.</em>
          </h2>
          <p>
            From custom web applications to dedicated business infrastructure, we build secure, high-performance systems with clear deliverables and fixed timelines.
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
          <SectionEyebrow>How We Deliver</SectionEyebrow>
          <h2>
            A Clear,
            <br />
            Predictable
            <br />
            Process
          </h2>
          <p>
            From architectural scoping to production deployment, work with dedicated engineers who prioritize certainty and clean execution.
          </p>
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
          <p>Modern architecture. Transparent delivery. Code built to scale.</p>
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
            <SectionEyebrow>Engineering & Strategy</SectionEyebrow>
            <h2>Insights for modern dev teams.</h2>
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
            <span className="cta-eyebrow">READY TO SHIP?</span>
            <h2>Ready to start your next project?</h2>
            <p>Let&apos;s build something exceptional together. Schedule a technical discovery call.</p>
          </div>

          <Link href="/contact" className="button button-blue">
            Get in Touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  )
}
