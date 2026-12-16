import Link from 'next/link'
import {
  ArrowRight,
  ShoppingBag,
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
  Users,
  Receipt,
  FolderKanban,
  CalendarDays,
  Boxes,
} from 'lucide-react'

const products = [
  {
    number: '01',
    category: 'CRM & Sales',
    title: 'ClientFlow',
    description: 'Manage leads, customers, sales pipelines and follow-ups in one place.',
    price: 'KSh 34,500',
    slug: 'clientflow',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=85',
    icon: Users,
  },
  {
    number: '02',
    category: 'Business Finance',
    title: 'CollectOS',
    description: 'Manage invoices, bills, expenses and employee payment records.',
    price: 'KSh 34,500',
    slug: 'collectos',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85',
    icon: Receipt,
  },
  {
    number: '03',
    category: 'Project Management',
    title: 'ProjectDesk',
    description: 'Coordinate projects, milestones, tasks, approvals and client delivery.',
    price: 'KSh 39,500',
    slug: 'projectdesk',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85',
    icon: FolderKanban,
  },
  {
    number: '04',
    category: 'Bookings',
    title: 'BookFlow',
    description: 'Organise appointments, availability, customer records and bookings.',
    price: 'KSh 27,500',
    slug: 'bookflow',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=900&q=85',
    icon: CalendarDays,
  },
  {
    number: '05',
    category: 'Inventory',
    title: 'StockPilot',
    description: 'Track stock, suppliers, purchase orders and low-inventory levels.',
    price: 'KSh 44,500',
    slug: 'stockpilot',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85',
    icon: Boxes,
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
  { number: '1', icon: MessageCircle, title: 'Share Your Needs', description: 'Tell us about your business and goals.' },
  { number: '2', icon: FileText, title: 'Choose Your System', description: 'Select a ready-made product to customise.' },
  { number: '3', icon: Monitor, title: 'We Customise', description: 'We adapt the existing system to your needs.' },
  { number: '4', icon: Rocket, title: 'Receive & Launch', description: 'Get your project package and handover.' },
]

const reasons = [
  { icon: Gem, title: 'Ready-Made Systems', description: 'A working foundation, not a blank page.' },
  { icon: Zap, title: 'Customised for You', description: 'Your branding and existing workflows.' },
  { icon: ShieldCheck, title: 'Practical Solutions', description: 'Built around real business operations.' },
  { icon: Headset, title: 'Clear Handover', description: 'Guidance to help you get started.' },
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
            Ready-made digital products and tailored technology solutions that
            help businesses work smarter, stay organised and grow with confidence.
          </p>

          <div className="hero-actions">
            <Link href="/products" className="button button-blue">
              <ShoppingBag size={16} />
              <span>Explore Products</span>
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
          <strong>Customisation Included</strong>
          <span>Personalised before delivery. Typical turnaround: 7–14 working days.</span>
        </div>

        <svg className="hero-wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,45 Q360,5 720,42 T1440,35 L1440,70 L0,70 Z" fill="var(--white)" />
        </svg>
      </section>

      <section className="home-products section-light" id="products">
        <div className="products-heading">
          <div>
            <SectionEyebrow>Our Digital Products</SectionEyebrow>
            <h2>Essential tools for <em>business.</em></h2>
            <p>Five ready-made business systems. Choose a product and have its existing features configured around your business.</p>
          </div>
          <Link href="/products" className="button button-dark">
            <span>View All Products</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="product-grid">
          {products.map((product) => {
            const Icon = product.icon
            return (
              <Link href={`/products/${product.slug}`} className="product-card" key={product.slug}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={`${product.title} business software`} loading="lazy" />
                  <span className="product-category">{product.category}</span>
                  <span className="product-number">{product.number}</span>
                </div>
                <div className="product-card-body">
                  <span className="product-icon"><Icon size={18} strokeWidth={1.7} /></span>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </div>
                <div className="product-card-footer">
                  <span><small>From</small>{product.price}</span>
                  <span className="product-open-btn" aria-hidden="true"><ArrowUpRight size={17} /></span>
                </div>
              </Link>
            )
          })}
        </div>
        <p className="products-note">One-time purchase. Customisation of existing features is included. Additional development is quoted separately.</p>
      </section>

      <section className="home-services">
        <div className="services-background" />
        <div className="services-accent-orbit" />
        <div className="services-copy">
          <SectionEyebrow>Custom Services</SectionEyebrow>
          <h2>Technology that moves your business <em>forward.</em></h2>
          <p>From websites and web applications to connected business systems, we create practical digital solutions tailored to your requirements.</p>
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
                <span className="service-icon"><Icon size={22} strokeWidth={1.6} /></span>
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
          <h2>A clear path from selection to <em>launch.</em></h2>
          <p>Choose a system, tell us what needs configuring, and receive your customised project.</p>
        </div>
        <div className="process-steps">
          {process.map((step) => {
            const Icon = step.icon
            return (
              <div className="process-step" key={step.number}>
                <span className="process-number">{step.number}</span>
                <span className="process-icon"><Icon size={24} strokeWidth={1.7} /></span>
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
          <h2>Built with purpose. <em>Delivered with care.</em></h2>
          <p>Thoughtful systems, practical customisation and a clear delivery process.</p>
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
              <h2>Find the right system for your business.</h2>
              <p>Tell us what you need. We’ll help you choose the right starting point.</p>
            </div>
            <Link href="/contact" className="button button-blue">
              <span>Get in Touch</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
