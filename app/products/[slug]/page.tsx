import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  MessageSquareText,
  Settings2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const products = {
  clientflow: {
    number: '01',
    name: 'ClientFlow',
    category: 'CRM & Sales Management',
    tagline: 'Every relationship. Every opportunity. Under control.',
    description:
      'A central workspace for managing leads, customer relationships and your sales pipeline. Keep conversations organised, see which opportunities need attention and follow every deal from first contact to close.',
    price: 'KSh 34,500',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1800&q=90',
    overview: 'ClientFlow gives your team a clearer view of its customers and sales activity without relying on scattered spreadsheets, notes or disconnected conversations.',
    features: [
      ['Lead & contact management', 'Keep prospect and customer details in one searchable workspace.'],
      ['Visual sales pipeline', 'Track opportunities through clear stages, from new lead to closed deal.'],
      ['Follow-up reminders', 'Keep important conversations and next steps from slipping through the cracks.'],
      ['Deal & activity tracking', 'Record notes, interactions, deal values and progress.'],
      ['Performance overview', 'Review pipeline activity and sales progress from a central dashboard.'],
      ['Team access', 'Give the right people access to the information they need.'],
    ],
    includes: ['Complete ClientFlow project', 'Source code and project files', 'Setup and configuration guidance', 'Branding and existing-workflow customisation', 'Handover documentation'],
    idealFor: 'Sales teams, agencies, consultants and service businesses that need a consistent way to manage prospects and customers.',
    note: 'CRM and pipeline management. Third-party email, SMS or messaging integrations are subject to provider availability and may require separate accounts or fees.',
  },
  collectos: {
    number: '02',
    name: 'CollectOS',
    category: 'Invoicing & Business Finance',
    tagline: 'Know what is coming in. Know what is going out.',
    description:
      'A practical finance operations workspace for creating invoices, tracking customer payments, recording business expenses and keeping tabs on bills and employee payments.',
    price: 'KSh 34,500',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1800&q=90',
    overview: 'CollectOS brings everyday payment and expense records into one organised system, helping you understand what has been invoiced, what has been paid and what still needs attention.',
    features: [
      ['Quotes & invoices', 'Prepare professional quotes and invoices and keep a record of what you send.'],
      ['Customer payment tracking', 'Monitor paid, pending, partial and overdue customer payments.'],
      ['Bills & expense tracking', 'Record supplier bills, operating expenses, due dates and payment status.'],
      ['Employee payment records', 'Track staff payments, payment dates and amounts for your records.'],
      ['Financial summaries', 'Review income, outstanding amounts and recorded expenses.'],
      ['Exportable records', 'Keep useful financial information available for reporting and review.'],
    ],
    includes: ['Complete CollectOS project', 'Source code and project files', 'Setup and configuration guidance', 'Branding and existing-workflow customisation', 'Handover documentation'],
    idealFor: 'Small businesses, independent professionals and growing teams that want better visibility over invoices, bills and everyday expenses.',
    note: 'CollectOS tracks employee payment records; it is not a statutory payroll, tax-calculation or bank-disbursement service unless separately specified and developed. Payment gateway and accounting integrations may require third-party accounts and fees.',
  },
  projectdesk: {
    number: '03',
    name: 'ProjectDesk',
    category: 'Project & Client Delivery',
    tagline: 'Keep the work moving. Keep everyone in the loop.',
    description:
      'A project delivery hub for organising tasks, milestones, deadlines, client approvals and deliverables. Give your team a shared view of progress while keeping clients informed at the right moments.',
    price: 'KSh 39,500',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=90',
    overview: 'ProjectDesk helps teams move projects from kickoff to handover with clearer ownership, visible deadlines and a more organised client experience.',
    features: [
      ['Project workspaces', 'Create projects with their own tasks, people, dates and status.'],
      ['Task assignment', 'Assign responsibilities and keep task progress visible.'],
      ['Milestones & deadlines', 'Break delivery into stages and monitor upcoming due dates.'],
      ['Client approvals', 'Share review points and record approval or feedback status.'],
      ['Deliverables & files', 'Keep project resources and delivery items organised.'],
      ['Progress reporting', 'See project status and communicate progress more clearly.'],
    ],
    includes: ['Complete ProjectDesk project', 'Source code and project files', 'Setup and configuration guidance', 'Branding and existing-workflow customisation', 'Handover documentation'],
    idealFor: 'Creative agencies, consultants, studios and service teams managing multiple client projects at once.',
    note: 'File storage, email notifications and external project integrations depend on the hosting setup and any third-party services selected.',
  },
  bookflow: {
    number: '04',
    name: 'BookFlow',
    category: 'Appointment & Booking Management',
    tagline: 'Make booking simple. Make your schedule work.',
    description:
      'A booking management system for handling appointments, availability and customer information. Spend less time coordinating schedules manually and give customers a clearer way to request a booking.',
    price: 'KSh 27,500',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1800&q=90',
    overview: 'BookFlow gives appointment-based businesses a structured way to manage their calendar, customer details and booking activity from one place.',
    features: [
      ['Booking calendar', 'View and manage upcoming appointments in one place.'],
      ['Availability settings', 'Set the days, hours and booking windows available to customers.'],
      ['Appointment management', 'Create, update, reschedule or cancel bookings.'],
      ['Customer records', 'Keep contact details and appointment history organised.'],
      ['Booking status', 'See which appointments are pending, confirmed or cancelled.'],
      ['Reminders & notifications', 'Support timely customer communication through configured notification services.'],
    ],
    includes: ['Complete BookFlow project', 'Source code and project files', 'Setup and configuration guidance', 'Branding and existing-workflow customisation', 'Handover documentation'],
    idealFor: 'Salons, consultants, wellness studios, tutors and other appointment-based businesses.',
    note: 'Online payments, calendar synchronisation and automated SMS or email reminders may require third-party accounts, configuration or additional development.',
  },
  stockpilot: {
    number: '05',
    name: 'StockPilot',
    category: 'Inventory & Purchase Orders',
    tagline: 'A sharper view of your stock and supply.',
    description:
      'An inventory operations system for tracking products, stock movement, suppliers and purchase orders. Know what is available, what is running low and what needs to be reordered.',
    price: 'KSh 44,500',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=90',
    overview: 'StockPilot helps product businesses bring inventory and purchasing information together, making it easier to monitor stock levels and plan replenishment.',
    features: [
      ['Product catalogue', 'Maintain product details, categories, SKUs and stock information.'],
      ['Stock level tracking', 'Monitor available quantities across your inventory.'],
      ['Low-stock alerts', 'Identify products that have reached their reorder threshold.'],
      ['Supplier management', 'Organise supplier contacts and purchasing information.'],
      ['Purchase orders', 'Prepare and track orders placed with suppliers.'],
      ['Inventory reporting', 'Review stock levels and purchasing activity.'],
    ],
    includes: ['Complete StockPilot project', 'Source code and project files', 'Setup and configuration guidance', 'Branding and existing-workflow customisation', 'Handover documentation'],
    idealFor: 'Retailers, wholesalers, distributors and product-based businesses that need more control over stock and reordering.',
    note: 'Barcode scanners, point-of-sale systems, accounting tools and multi-location inventory can be integrated or extended where required; these may be quoted separately.',
  },
} as const

type ProductSlug = keyof typeof products

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }))
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = products[slug as ProductSlug]

  if (!product) notFound()

  return (
    <main className="product-detail-page">
      <section className="product-detail-hero">
        <div className="product-detail-hero-image" style={{ backgroundImage: `url(${product.image})` }} />
        <div className="product-detail-hero-shade" />
        <div className="product-detail-hero-inner">
          <Link href="/products" className="product-back-link">
            <ArrowLeft size={15} /> Back to products
          </Link>
          <div className="product-detail-heading">
            <span className="product-detail-eyebrow">STACKPRISMA / PRODUCT {product.number}</span>
            <span className="product-detail-category">{product.category}</span>
            <h1>{product.name}<span>.</span></h1>
            <p className="product-detail-tagline">{product.tagline}</p>
            <p className="product-detail-description">{product.description}</p>
            <div className="product-detail-actions">
              <Link href={`/contact?product=${slug}`} className="button button-blue">
                <span>Enquire about {product.name}</span>
                <ArrowUpRight size={16} />
              </Link>
              <a href="#features" className="button button-outline">
                <span>Explore features</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="product-detail-price-panel">
            <span className="product-detail-price-label">One-time product price</span>
            <strong>{product.price}</strong>
            <span className="product-detail-price-note">Customisation of existing features included.</span>
          </div>
        </div>
      </section>

      <div className="product-detail-content">
        <div className="product-detail-breadcrumb">
          <Link href="/">Home</Link><ChevronRight size={13} /><Link href="/products">Products</Link><ChevronRight size={13} /><span>{product.name}</span>
        </div>

        <section className="product-overview-section">
          <div className="product-section-label"><span>01</span> THE SYSTEM</div>
          <div className="product-overview-copy">
            <h2>Designed to make everyday work <em>clearer.</em></h2>
            <p>{product.overview}</p>
            <div className="product-ideal-for"><Sparkles size={17} /><div><strong>Who it is for</strong><p>{product.idealFor}</p></div></div>
          </div>
        </section>

        <section className="product-features-section" id="features">
          <div className="product-section-heading">
            <div><div className="product-section-label"><span>02</span> WHAT IT DOES</div><h2>Everything you need to<br /><em>get organised.</em></h2></div>
            <p>Explore the core capabilities included in {product.name}.</p>
          </div>
          <div className="product-feature-grid">
            {product.features.map(([title, description], index) => (
              <article className="product-feature-card" key={title}>
                <span className="product-feature-number">0{index + 1}</span>
                <span className="product-feature-icon"><CheckCircle2 size={19} strokeWidth={1.6} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="product-included-section">
          <div className="product-included-copy">
            <div className="product-section-label"><span>03</span> YOUR PACKAGE</div>
            <h2>More than an idea.<br /><em>A ready-made foundation.</em></h2>
            <p>You receive the existing project and a guided customisation process to prepare it for your business.</p>
          </div>
          <div className="product-included-list">
            {product.includes.map((item) => <div className="product-included-item" key={item}><Check size={17} /><span>{item}</span></div>)}
          </div>
        </section>

        <section className="product-customisation-section">
          <div className="product-customisation-icon"><Settings2 size={25} /></div>
          <div className="product-customisation-copy">
            <span className="product-detail-eyebrow">MADE TO FIT YOUR BUSINESS</span>
            <h2>Start with a system.<br /><em>Make it yours.</em></h2>
            <p>After you choose a product, share your requirements, branding and preferred workflow. We configure the existing features around your needs before delivery.</p>
            <div className="product-customisation-points">
              <span><Check size={15} /> Branding and visual adjustments</span>
              <span><Check size={15} /> Configuration of existing features</span>
              <span><Check size={15} /> Typical turnaround: 7–14 working days</span>
            </div>
          </div>
          <div className="product-customisation-aside"><ShieldCheck size={21} /><p>{product.note}</p></div>
        </section>

        <section className="product-detail-cta">
          <div><span className="product-detail-eyebrow">READY WHEN YOU ARE</span><h2>Put a better system<br /><em>to work.</em></h2><p>Tell us a little about your business and how you want to use {product.name}.</p></div>
          <Link href={`/contact?product=${slug}`} className="button button-blue"><MessageSquareText size={16} /><span>Start an enquiry</span><ArrowRight size={16} /></Link>
        </section>

        <div className="product-detail-bottom-links">
          <Link href="/products"><ArrowLeft size={15} /> Explore all products</Link>
          <Link href="/contact">Need something built from scratch? <ArrowUpRight size={15} /></Link>
        </div>
      </div>
    </main>
  )
}
