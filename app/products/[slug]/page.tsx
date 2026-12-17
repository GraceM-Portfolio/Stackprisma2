
import Link from 'next/link'
import Image from 'next/image'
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
import RegionalPrice from '@/components/products/RegionalPrice'

const products = {
  companypro: {
    number: '01',
    name: 'CompanyPro',
    price: 269,
    category: 'Client, Employee & Company Management',
    tagline: 'Bring your people, relationships and operations together.',
    description:
      'A central management workspace for the people and relationships behind your business. Organise client records, manage leads and follow-ups, maintain employee information and bring everyday company administration into one structured system.',
    image:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1800&q=90',
    overview:
      'CompanyPro brings customer relationship management and employee administration together. Keep client information, employee records and important business details organised without relying on disconnected spreadsheets and scattered documents.',
    features: [
      ['Client & contact management', 'Maintain customer profiles, contact details, notes, documents and interaction history.'],
      ['Lead & opportunity tracking', 'Organise prospective customers, sales opportunities and follow-up activities.'],
      ['Employee records', 'Maintain employee profiles, employment information, departments and role assignments.'],
      ['Attendance & leave records', 'Record attendance, leave requests and employee availability.'],
      ['Performance & compensation records', 'Organise performance information and compensation records for internal administration.'],
      ['Company administration', 'Keep important company information, responsibilities and administrative records accessible.'],
    ],
    includes: [
      'CompanyPro system project and source files',
      'Setup and configuration guidance',
      'Branding and visual adjustments',
      'Configuration of supported existing workflows',
      'Handover documentation',
    ],
    idealFor:
      'Small and growing businesses, agencies, professional service firms and organisations that need a more organised way to manage both customers and employees.',
    note:
      'CompanyPro covers client relationship management and employee administration. Statutory payroll calculations, tax compliance and salary disbursement are not included unless separately specified and developed for the relevant market.',
  },

  stockpilot: {
    number: '02',
    name: 'StockPilot',
    price: 349,
    category: 'Inventory, Purchasing & Profit Management',
    tagline: 'Know what you have. Understand what it costs.',
    description:
      'An inventory management workspace for tracking products, stock movements, supplier information and purchasing activity. Monitor available quantities, understand product costs and get a clearer picture of inventory performance.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=90',
    overview:
      'StockPilot helps product-based businesses maintain better control over inventory. From product records and stock movements to purchasing costs and replenishment, bring the information behind your stock decisions into one organised system.',
    features: [
      ['Product catalogue', 'Maintain product details, categories, SKUs, variants and inventory information.'],
      ['Stock movement tracking', 'Record incoming stock, outgoing stock, adjustments and current quantities.'],
      ['Supplier records', 'Organise supplier details and the purchasing information associated with products.'],
      ['Purchase receiving', 'Record received goods and update inventory quantities against incoming orders.'],
      ['Cost & margin analysis', 'Review product costs, selling prices and estimated margins to understand product performance.'],
      ['Inventory insights', 'Monitor low-stock items, reorder requirements, stock valuation and slow-moving products.'],
    ],
    includes: [
      'StockPilot system project and source files',
      'Setup and configuration guidance',
      'Branding and visual adjustments',
      'Configuration of supported inventory workflows',
      'Handover documentation',
    ],
    idealFor:
      'Retailers, wholesalers, distributors, online stores and product-based businesses that need visibility over inventory, product costs and stock movement.',
    note:
      'StockPilot focuses on inventory operations and stock performance. Advanced point-of-sale, accounting, barcode hardware and external platform integrations may require separate configuration or development. Procurement approvals and purchasing workflows can be handled through ProcurePro.',
  },

  billflow: {
    number: '03',
    name: 'BillFlow',
    price: 219,
    category: 'Billing, Invoicing & Financial Management',
    tagline: 'Keep your business finances organised.',
    description:
      'A practical financial operations workspace for preparing quotes and invoices, tracking payments, recording expenses and monitoring business bills. Understand what has been invoiced, what has been paid and what still needs attention.',
    image: '/images/products/billflow/billflow-main.jpg',
    overview:
      'BillFlow brings everyday billing and financial records into one organised workspace. Keep track of customer invoices, outstanding balances, supplier bills and operating expenses without treating disconnected records as your financial management system.',
    features: [
      ['Quotes & estimates', 'Prepare and organise customer quotations before work or sales are confirmed.'],
      ['Invoice management', 'Create, issue and track invoices with clear payment statuses.'],
      ['Payment tracking', 'Record full and partial payments, outstanding balances and overdue amounts.'],
      ['Bills & payables', 'Organise supplier bills, due dates and payment records.'],
      ['Expense management', 'Record operating expenses and categorise business spending.'],
      ['Financial summaries', 'Review invoiced income, recorded payments, expenses and outstanding balances.'],
    ],
    featureImages: [
      '/images/products/billflow/quotes-estimates.jpg',
      '/images/products/billflow/invoice-management.jpg',
      '/images/products/billflow/payment-tracking.jpg',
      '/images/products/billflow/bills-payables.jpg',
      '/images/products/billflow/expense-management.jpg',
      '/images/products/billflow/financial-summaries.jpg',
    ],
    includes: [
      'BillFlow system project and source files',
      'Setup and configuration guidance',
      'Branding and visual adjustments',
      'Configuration of supported billing workflows',
      'Handover documentation',
    ],
    idealFor:
      'Small businesses, consultants, agencies, independent professionals and growing teams that need better visibility over invoices, payments, bills and expenses.',
    note:
      'BillFlow supports operational billing and financial record management. It is not a substitute for a full accounting system, statutory tax filing or regulated financial services. Payment gateway, banking and accounting integrations may require third-party accounts and additional development.',
  },

  projectdesk: {
    number: '04',
    name: 'ProjectDesk',
    price: 299,
    category: 'Project, Team & Client Delivery Management',
    tagline: 'Keep the work moving. Keep everyone in the loop.',
    description:
      'A project delivery workspace for coordinating tasks, deadlines, team responsibilities and client deliverables. Give everyone involved a clearer view of what needs to happen, who is responsible and how work is progressing.',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=90',
    overview:
      'ProjectDesk helps teams organise the execution of work from initial planning through to final delivery. Bring projects, responsibilities, milestones and client communication into a shared operational workspace.',
    features: [
      ['Project workspaces', 'Create dedicated project records with descriptions, teams, timelines and status.'],
      ['Task assignment', 'Break projects into tasks, assign responsibilities and track progress.'],
      ['Milestones & deadlines', 'Organise delivery stages and monitor important dates.'],
      ['Team collaboration', 'Give team members a shared view of responsibilities, updates and project activity.'],
      ['Client delivery & approvals', 'Organise deliverables, client feedback, review stages and approval status.'],
      ['Time & project reporting', 'Track project time, review progress and monitor project budgets and delivery performance.'],
    ],
    includes: [
      'ProjectDesk system project and source files',
      'Setup and configuration guidance',
      'Branding and visual adjustments',
      'Configuration of supported project workflows',
      'Handover documentation',
    ],
    idealFor:
      'Creative agencies, software teams, consultants, studios and service businesses coordinating multiple projects, teams and client deliverables.',
    note:
      'ProjectDesk focuses on project execution and delivery. Client relationship records are managed through CompanyPro, while advanced external integrations, storage requirements and specialised reporting may require additional configuration or development.',
  },

  procurepro: {
    number: '05',
    name: 'ProcurePro',
    price: 299,
    category: 'Procurement & Supplier Management',
    tagline: 'Make purchasing more structured and accountable.',
    description:
      'A procurement management workspace for organising purchase requests, supplier information, approvals and purchase orders. Bring more structure to purchasing decisions and improve visibility over business spending.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=90',
    overview:
      'ProcurePro gives businesses a structured way to manage purchasing activity. Organise supplier information, compare purchasing options, route requests for approval and maintain a clear record of orders and procurement decisions.',
    features: [
      ['Purchase requests', 'Create and organise internal requests for products, materials and services.'],
      ['Supplier management', 'Maintain supplier profiles, contact information and purchasing records.'],
      ['Supplier quotations', 'Record and compare supplier quotations to support purchasing decisions.'],
      ['Approval workflows', 'Route purchase requests through defined review and approval processes.'],
      ['Purchase orders', 'Prepare, issue and track purchase orders and their status.'],
      ['Procurement reporting', 'Review purchasing activity, supplier performance and spending information.'],
    ],
    includes: [
      'ProcurePro system project and source files',
      'Setup and configuration guidance',
      'Branding and visual adjustments',
      'Configuration of supported procurement workflows',
      'Handover documentation',
    ],
    idealFor:
      'Businesses, organisations, procurement teams and operations departments that regularly purchase products, materials or services from multiple suppliers.',
    note:
      'ProcurePro focuses on procurement requests, approvals, supplier records and purchase orders. Inventory updates after goods are received can be handled through StockPilot. Advanced supplier integrations and specialised approval requirements may require additional development.',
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

  const featureImages =
    'featureImages' in product ? product.featureImages : undefined

  return (
    <main className="product-detail-page">
      <section className="product-detail-hero">
        <div
          className="product-detail-hero-image"
          style={{ backgroundImage: `url("${product.image}")` }}
        />
        <div className="product-detail-hero-shade" />

        <div className="product-detail-hero-inner">
          <Link href="/products" className="product-back-link">
            <ArrowLeft size={15} /> Back to systems
          </Link>

          <div className="product-detail-heading">
            <span className="product-detail-eyebrow">
              STACKPRISMA / SYSTEM {product.number}
            </span>

            <span className="product-detail-category">
              {product.category}
            </span>

            <h1>
              {product.name}
              <span>.</span>
            </h1>

            <p className="product-detail-tagline">{product.tagline}</p>
            <p className="product-detail-description">
              {product.description}
            </p>

            <div className="product-detail-actions">
              <Link
                href={`/contact?product=${slug}`}
                className="button button-blue"
              >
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
            <span className="product-detail-price-label">
              ONE-TIME SYSTEM PRICE
            </span>

            <RegionalPrice basePrice={product.price} />
          </div>
        </div>
      </section>

      <div className="product-detail-content">
        <div className="product-detail-breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={13} />
          <Link href="/products">Systems</Link>
          <ChevronRight size={13} />
          <span>{product.name}</span>
        </div>

        <section className="product-overview-section">
          <div className="product-section-label">
            <span>01</span> THE SYSTEM
          </div>

          <div className="product-overview-copy">
            <h2>
              Designed to make everyday work <em>clearer.</em>
            </h2>

            <p>{product.overview}</p>

            <div className="product-ideal-for">
              <Sparkles size={17} />
              <div>
                <strong>Who it is for</strong>
                <p>{product.idealFor}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="product-features-section" id="features">
          <div className="product-section-heading">
            <div>
              <div className="product-section-label">
                <span>02</span> WHAT IT DOES
              </div>

              <h2>
                Practical tools.
                <br />
                <em>Clearer workflows.</em>
              </h2>
            </div>

            <p>
              Explore the proposed core capabilities and workflows for{' '}
              {product.name}. Final scope is confirmed during project
              discussions.
            </p>
          </div>

          <div className="product-feature-grid">
            {product.features.map(([title, description], index) => {
              const featureImage = featureImages?.[index]

              return (
                <article className="product-feature-card" key={title}>
                  {featureImage && (
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '4 / 3',
                        overflow: 'hidden',
                        borderRadius: '8px',
                        marginBottom: '20px',
                      }}
                    >
                      <Image
                        src={featureImage}
                        alt={`${title} – BillFlow feature`}
                        fill
                        sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  )}

                  <span className="product-feature-number">
                    0{index + 1}
                  </span>

                  <span className="product-feature-icon">
                    <CheckCircle2 size={19} strokeWidth={1.6} />
                  </span>

                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="product-included-section">
          <div className="product-included-copy">
            <div className="product-section-label">
              <span>03</span> THE PROJECT
            </div>

            <h2>
              A clear starting point.
              <br />
              <em>A system shaped around your needs.</em>
            </h2>

            <p>
              The one-time standard price includes the system's agreed
              scope, initial setup and configuration, and basic
              customisation of supported existing features. Additional
              modules, substantial workflow changes and new functionality
              are scoped and quoted separately.
            </p>
          </div>

          <div className="product-included-list">
            {product.includes.map((item) => (
              <div className="product-included-item" key={item}>
                <Check size={17} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="product-customisation-section">
          <div className="product-customisation-icon">
            <Settings2 size={25} />
          </div>

          <div className="product-customisation-copy">
            <span className="product-detail-eyebrow">
              CONFIGURED AROUND YOUR BUSINESS
            </span>

            <h2>
              Start with a system.
              <br />
              <em>Make it work for you.</em>
            </h2>

            <p>
              Tell us about your business, the people who will use the
              system and the workflows you want to organise. We review
              your requirements, agree on the project scope and confirm
              any additional costs before work begins.
            </p>

            <div className="product-customisation-points">
              <span>
                <Check size={15} /> Branding and visual adjustments
              </span>
              <span>
                <Check size={15} /> Configuration of agreed features
              </span>
              <span>
                <Check size={15} /> Additional requirements scoped separately
              </span>
            </div>
          </div>

          <div className="product-customisation-aside">
            <ShieldCheck size={21} />
            <p>{product.note}</p>
          </div>
        </section>

        <section className="product-detail-cta">
          <div>
            <span className="product-detail-eyebrow">
              READY WHEN YOU ARE
            </span>

            <h2>
              Put a better system
              <br />
              <em>to work.</em>
            </h2>

            <p>
              Tell us a little about your business and what you want
              {` ${product.name} `}to help you manage.
            </p>
          </div>

          <Link
            href={`/contact?product=${slug}`}
            className="button button-blue"
          >
            <MessageSquareText size={16} />
            <span>Start Your Project Today</span>
            <ArrowRight size={16} />
          </Link>
        </section>

        <div className="product-detail-bottom-links">
          <Link href="/products">
            <ArrowLeft size={15} /> Explore all systems
          </Link>

          <Link href="/contact">
            Need something built from scratch? <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </main>
  )
}
