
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
  LayoutTemplate,
  ChartNoAxesCombined,
  Palette,
} from 'lucide-react'

const products = [
  {
    number: '01',
    category: 'WEBSITE TEMPLATE',
    title: 'Modern Website',
    description: 'Clean. Professional. Conversion-focused.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85',
    icon: Monitor,
  },
  {
    number: '02',
    category: 'UI KIT',
    title: 'Premium UI Kit',
    description: 'Design faster. Build better.',
    image:
      'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1000&q=85',
    icon: Layers3,
  },
  {
    number: '03',
    category: 'BUSINESS SYSTEM',
    title: 'Business Dashboard',
    description: 'Track. Analyse. Grow.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85',
    icon: ChartNoAxesCombined,
  },
  {
    number: '04',
    category: 'SOCIAL MEDIA',
    title: 'Social Media Kit',
    description: 'Create. Engage. Grow.',
    image:
      'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85',
    icon: Palette,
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
    number: '01',
    icon: MessageCircle,
    title: 'Share Your Vision',
    description: 'Tell us what you need.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Get a Plan',
    description: 'Receive a tailored proposal.',
  },
  {
    number: '03',
    icon: Monitor,
    title: 'We Build',
    description: 'Watch your idea come to life.',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch & Grow',
    description: 'Start using your solution.',
  },
]

const reasons = [
  {
    icon: Gem,
    title: 'Premium Quality',
    description: 'Thoughtful, exceptional digital experiences.',
  },
  {
    icon: Zap,
    title: 'Reliable Delivery',
    description: 'Clear timelines. Consistent communication.',
  },
  {
    icon: ShieldCheck,
    title: 'Built to Perform',
    description: 'Solutions designed around your goals.',
  },
  {
    icon: Headset,
    title: 'Dedicated Support',
    description: 'Guidance when you need it.',
  },
]

const insights = [
  {
    category: 'DIGITAL STRATEGY',
    title: 'Building a stronger digital foundation',
    description: 'The systems and decisions that help modern businesses grow.',
    slug: 'digital-foundation',
  },
  {
    category: 'BUSINESS SYSTEMS',
    title: 'Work smarter with better systems',
    description: 'How structured workflows can simplify everyday operations.',
    slug: 'better-business-systems',
  },
  {
    category: 'WEB DEVELOPMENT',
    title: 'What makes a website work harder?',
    description: 'Beyond appearance: performance, clarity and conversion.',
    slug: 'websites-that-work',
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
          <SectionEyebrow>Digital Products <span className="eyebrow-dot">•</span> Custom Solutions</SectionEyebrow>

          <h1>
            Build. Organise.
            <br />
            <em>Grow.</em>
          </h1>

          <p className="hero-description">
            Premium digital products and expert development services to
            help you work smarter, create better and scale faster.
          </p>

          <div className="hero-actions">
            <Link href="/products" className="button button-lime">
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
          <Zap size={23} className="lime-icon" />
          <strong>Thoughtful Delivery</strong>
          <span>Quality solutions, built around your needs.</span>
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
            Creators
          </h2>
          <p>
            Carefully curated digital tools to help you organise,
            create and move your next project forward.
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
                href="/products"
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
                  <span>Explore Product</span>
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
            From websites and web applications to business systems,
            we build scalable, high-performance solutions tailored
            to your needs.
          </p>
          <Link href="/contact" className="button button-lime">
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
          <p>
            Get from idea to launch with clarity and confidence.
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

          <Link href="/contact" className="button button-lime">
            Get in Touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  )
}
