
import Image from 'next/image'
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
import RegionalPrice from '@/components/products/RegionalPrice'

const products = {
  companypro: {
    number: '01',
    name: 'CompanyPro',
    category: 'Client, Employee & Company Management System',
    tagline: 'Bring your people, clients and company operations together.',
    description:
      'A centralised business management system for organising customer relationships, employee records and essential company administration.',
    price: 269,
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1800&q=85',
    features: [
      ['Users & access management', 'Organise user accounts, roles and permissions across your organisation.'],
      ['Client management', 'Maintain customer profiles, contact details, notes and relationship records.'],
      ['Lead management', 'Track prospects, opportunities, follow-ups and sales activity.'],
      ['Employee records', 'Organise employee profiles, departments and employment information.'],
      ['Attendance & leave', 'Manage attendance records, leave requests and approvals.'],
      ['Performance records', 'Keep employee performance information and relevant management records organised.'],
    ],
    includes: [
      'Centralised client and employee records',
      'Role-based access structure',
      'Organised company administration',
      'Management overview',
      'Initial setup and configuration',
    ],
    idealFor: 'Businesses managing clients, employees and internal administration.',
    note: 'Payroll and statutory compliance features require country-specific configuration and are not assumed to be included.',
  },
  stockpilot: {
    number: '02',
    name: 'StockPilot',
    category: 'Inventory, Purchasing & Profit Management',
    tagline: 'Know what you have, what it costs and what it earns.',
    description:
      'An inventory management system designed to help businesses organise stock, purchasing, supplier records and product profitability.',
    price: 349,
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1800&q=85',
    features: [
      ['Product management', 'Organise products, categories, variants and SKU information.'],
      ['Stock movements', 'Record stock received, sold, transferred and adjusted.'],
      ['Supplier records', 'Keep supplier details and purchasing information organised.'],
      ['Purchase orders', 'Prepare purchase orders and record received inventory.'],
      ['Cost & profit analysis', 'Review product costs, selling prices and estimated margins.'],
      ['Stock alerts & reports', 'Monitor low-stock items, stock valuation and slow-moving products.'],
    ],
    includes: [
      'Product and inventory records',
      'Stock movement tracking',
      'Supplier and purchasing records',
      'Cost and margin visibility',
      'Inventory reporting',
    ],
    idealFor: 'Retailers, wholesalers and businesses managing physical inventory.',
    note: 'StockPilot manages inventory after goods are received. Procurement approvals and purchasing workflows can be handled separately.',
  },
  billflow: {
    number: '03',
    name: 'BillFlow',
    category: 'Billing, Invoicing & Financial Management',
    tagline: 'Bring your business billing and financial records into order.',
    description:
      'A practical financial administration system for preparing quotations, issuing invoices, tracking payments and organising business expenses.',
    price: 219,
    image: '/images/products/billflow/billflow-main.jpg',
    featureImages: [
      '/images/products/billflow/quotes-estimates.jpg',
      '/images/products/billflow/invoice-management.jpg',
      '/images/products/billflow/payment-tracking.jpg',
      '/images/products/billflow/bills-payables.jpg',
      '/images/products/billflow/expense-management.jpg',
      '/images/products/billflow/financial-summaries.jpg',
    ],
    features: [
      ['Quotes & estimates', 'Prepare and organise customer quotations before work or sales are confirmed.'],
      ['Invoice management', 'Create, issue and track invoices with clear payment statuses.'],
      ['Payment tracking', 'Record full and partial payments, outstanding balances and overdue amounts.'],
      ['Bills & payables', 'Organise supplier bills, due dates and payment records.'],
      ['Expense management', 'Record operating expenses and categorise business spending.'],
      ['Financial summaries', 'Review invoiced income, recorded payments, expenses and outstanding balances.'],
    ],
    includes: [
      'Quotation and invoice management',
      'Payment and outstanding balance tracking',
      'Supplier bills and payable records',
      'Expense organisation',
      'Financial summaries and reports',
    ],
    idealFor: 'Service businesses, consultants and growing companies that need organised billing and financial records.',
    note: 'BillFlow supports financial administration and reporting. It is not represented as a full accounting or tax-compliance platform.',
  },
  projectdesk: {
    number: '04',
    name: 'ProjectDesk',
    category: 'Project, Team & Client Delivery Management',
    tagline: 'Keep projects moving and delivery organised.',
    description:
      'A project and delivery management system for coordinating tasks, teams, timelines, client communication and project progress.',
    price: 299,
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1800&q=85',
    features: [
      ['Project management', 'Create projects and organise work by client, team or objective.'],
      ['Tasks & assignments', 'Assign responsibilities, track progress and manage priorities.'],
      ['Milestones & deadlines', 'Set project milestones and monitor important delivery dates.'],
      ['Team collaboration', 'Keep project communication and updates organised.'],
      ['Client delivery', 'Share deliverables and manage client reviews and approvals.'],
      ['Time & budget tracking', 'Monitor time, project costs and delivery performance.'],
    ],
    includes: [
      'Project and task organisation',
      'Team assignment structure',
      'Milestone and deadline tracking',
      'Client delivery workflow',
      'Project reporting',
    ],
    idealFor: 'Agencies, consultancies and teams delivering multiple client projects.',
    note: 'ProjectDesk focuses on project execution and delivery rather than maintaining a full customer relationship or employee administration system.',
  },
  procurepro: {
    number: '05',
    name: 'ProcurePro',
    category: 'Procurement & Supplier Management',
    tagline: 'Make purchasing more structured and accountable.',
    description:
      'A procurement management system for organising purchase requests, approvals, supplier comparisons, purchase orders and business spending.',
    price: 299,
    image:
      'https://images.unsplash.com/photo-1553413077-190dd305871c?w=1800&q=85',
    features: [
      ['Purchase requests', 'Create and organise internal requests for goods and services.'],
      ['Approval workflows', 'Structure purchasing approvals and authorisation stages.'],
      ['Supplier management', 'Maintain supplier profiles and purchasing history.'],
      ['Supplier comparisons', 'Compare supplier quotations, pricing and proposed terms.'],
      ['Purchase orders', 'Prepare and track approved purchase orders.'],
      ['Spend reporting', 'Review procurement activity, spending and supplier performance.'],
    ],
    includes: [
      'Purchase request management',
      'Approval workflow structure',
      'Supplier records and comparisons',
      'Purchase order tracking',
      'Procurement reporting',
    ],
    idealFor: 'Businesses with regular purchasing requirements and supplier relationships.',
    note: 'ProcurePro handles procurement and purchasing approvals. Received inventory can be managed through StockPilot.',
  },
}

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

  if (!(slug in products)) {
    notFound()
  }

  const product = products[slug as ProductSlug]
  const featureImages =
    'featureImages' in product ? product.featureImages : undefined

  return (
    <main>
      <section className="product-detail-hero">
        <div className="container">
          <Link href="/products" className="product-detail-breadcrumb">
            <ArrowLeft size={15} />
            All systems
          </Link>

          <div className="product-detail-hero-grid">
            <div className="product-detail-hero-content">
              <span className="section-label">
                STACKPRISMA / SYSTEM {product.number}
              </span>

              <span className="product-detail-category">
                {product.category}
              </span>

              <h1>{product.name}</h1>

              <p className="product-detail-tagline">{product.tagline}</p>

              <p className="product-detail-description">
                {product.description}
              </p>

              <div className="product-detail-actions">
                <Link
                  href={`/contact?product=${slug}`}
                  className="btn btn-primary"
                >
                  Start Your Project Today
                  <ArrowUpRight size={17} />
                </Link>

                <Link href="#features" className="btn btn-secondary">
                  Explore features
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="product-detail-hero-image">
              <Image
                src={product.image}
                alt={`${product.name} system preview`}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      <section className="product-detail-overview section">
        <div className="container product-overview-grid">
          <div>
            <span className="section-label">THE SYSTEM</span>
            <h2>Designed around the way your business operates.</h2>
          </div>

          <div>
            <p>{product.description}</p>
            <p>{product.note}</p>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="product-detail-features section"
      >
        <div className="container">
          <div className="product-features-heading">
            <span className="section-label">SYSTEM CAPABILITIES</span>
            <h2>What the system can include.</h2>
            <p>
              The standard system scope is configured around the capabilities
              below. Final requirements are confirmed before work begins.
            </p>
          </div>

          <div className="product-features-grid">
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
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="product-detail-included section">
        <div className="container product-included-grid">
          <div>
            <span className="section-label">STANDARD SYSTEM SCOPE</span>
            <h2>What is included.</h2>
            <p>
              Your one-time standard price covers the agreed system scope,
              initial setup, configuration and basic customisation of
              supported existing features.
            </p>
          </div>

          <div className="product-included-list">
            {product.includes.map((item) => (
              <div key={item}>
                <CheckCircle2 size={19} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="product-detail-customisation section">
        <div className="container">
          <div className="product-customisation-card">
            <div>
              <span className="section-label">CONFIGURATION & CUSTOMISATION</span>
              <h2>Your requirements matter.</h2>
              <p>
                Additional modules, substantial workflow changes, new
                functionality and extra integrations beyond the standard
                scope are reviewed and quoted separately before work begins.
              </p>
            </div>

            <Settings2 size={36} strokeWidth={1.3} />
          </div>
        </div>
      </section>

      <section className="product-detail-price section">
        <div className="container">
          <div className="product-detail-price-card">
            <div>
              <span className="section-label">ONE-TIME SYSTEM PRICE</span>
              <h2>{product.name}</h2>
              <p>
                A one-time standard price for the agreed system scope.
                No subscription.
              </p>
            </div>

            <div className="product-detail-price-value">
              <RegionalPrice basePrice={product.price} />
              <Link
                href={`/contact?product=${slug}`}
                className="btn btn-primary"
              >
                Start Your Project Today
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="product-detail-cta section">
        <div className="container">
          <span className="section-label">NEXT STEP</span>
          <h2>Let's discuss what your business needs.</h2>
          <p>
            Tell us about your requirements. We will review the scope and
            confirm the appropriate system configuration and pricing.
          </p>

          <Link
            href={`/contact?product=${slug}`}
            className="btn btn-primary"
          >
            Start Your Project Today
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  )
}
