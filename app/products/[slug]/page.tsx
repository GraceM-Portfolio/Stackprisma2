import type { Metadata } from 'next'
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

type Feature = [string, string]

type Product = {
  name: string
  price: number
  category: string
  tagline: string
  description: string
  overview: string
  idealFor: string
  note: string
  seats: number
  themes: number
  attachments: boolean
  features: Feature[]
  previews: Feature[]
}

const products: Record<string, Product> = {
  companycore: {
    name: 'CompanyCore',
    price: 1299,
    category: 'Integrated Business Management',
    tagline: 'One business. One connected workspace.',
    description:
      'Bring inventory, procurement, bookings, staff, customer relationships and financial operations together in one connected business system.',
    overview:
      'CompanyCore is one integrated application, not a bundle of separate apps. A single login, company profile and permission system connect six specialist workspaces. Confirmed cross-department transfers connect business records while protecting confidential information.',
    idealFor:
      'Growing businesses that need several departments to work within one managed company environment.',
    seats: 30,
    themes: 8,
    attachments: true,
    features: [
      ['Inventory & assets', 'Manage stock movements, equipment custody, maintenance and inventory controls.'],
      ['Procurement', 'Organize supplier quotations, approvals, purchase orders and delivery receipts.'],
      ['Bookings & services', 'Coordinate customers, bookings, service teams, job costs and delivery.'],
      ['Staff & payroll', 'Organize employee records, attendance, leave, payroll preparation and payslips.'],
      ['Customer relationships', 'Manage prospects, sales opportunities, human-led support and feedback.'],
      ['Billing & finance', 'Prepare billing documents, record payments, manage supplier bills, expenses and renewals.'],
    ],
    previews: [
      ['Connected workflows', 'Confirmed, permission-controlled transfers connect departmental records.'],
      ['Department permissions', 'Assign different department access to authorized users.'],
      ['Asset manager workspace', 'See the tools relevant to inventory and assets.'],
      ['Sidebar personalization', 'Choose from eight visibly distinct sidebar palettes.'],
    ],
    note:
      'CompanyCore connects departments through explicit, permission-controlled transfers rather than automatically mirroring every record. It is not a statutory payroll or accounting platform, a payment processor or a fully offline application.',
  },

  assetnexus: {
    name: 'AssetNexus',
    price: 449,
    category: 'Inventory & Asset Management',
    tagline: 'Know what you own. Control what you use.',
    description:
      'Manage stock, equipment, purchasing, maintenance and resource costs from one organized workspace.',
    overview:
      'AssetNexus connects multi-location inventory with physical asset custody and maintenance. Monitor available stock, incoming purchases and equipment costs, and document maintenance parts and asset custodians.',
    idealFor:
      'Distributors, warehouses, facilities teams, contractors and product businesses managing valuable physical resources.',
    seats: 10,
    themes: 6,
    attachments: true,
    features: [
      ['Inventory catalogue', 'Organize item records, SKU information and standard costs.'],
      ['Stock control', 'Monitor stock balances across locations and record incoming, outgoing and transfer movements.'],
      ['Asset register', 'Track individual assets, custodians, acquisition costs and printable QR profiles.'],
      ['Maintenance & spare parts', 'Manage recurring maintenance and linked spare parts that reduce stock when issued.'],
      ['Purchasing & replenishment', 'Prepare purchase orders, receive stock and review replenishment requirements.'],
      ['Count approvals', 'Submit stock counts and review independent approvals with stale-balance safeguards.'],
    ],
    previews: [
      ['Asset manager dashboard', 'Role-focused visibility into physical resources.'],
      ['Analyst dashboard', 'Read-only reporting and operational visibility.'],
      ['Evergreen sidebar', 'Personalize the workspace with a distinct sidebar palette.'],
      ['Mulberry sidebar', 'Choose a different palette whenever needed.'],
    ],
    note:
      'AssetNexus uses whole-unit stock quantities, standard-cost valuation and one company currency. It is not a full accounting or statutory inspection system. Printed QR labels require a compatible scanning workflow.',
  },

  procurepro: {
    name: 'ProcurePro',
    price: 349,
    category: 'Procurement & Supplier Management',
    tagline: 'Buy smarter. Deliver with confidence.',
    description:
      'Control buying decisions, supplier quotations, approvals, purchase orders and deliveries.',
    overview:
      'ProcurePro brings the purchasing journey together, from requests and independent approvals to supplier quotations, documented orders and receiving. See approved budgets, commitments and purchasing progress in one workspace.',
    idealFor:
      'Businesses, operations teams, facilities managers and procurement teams regularly purchasing goods, materials and services.',
    seats: 10,
    themes: 8,
    attachments: true,
    features: [
      ['Purchase requests', 'Record requirements, estimated costs, priorities and required delivery dates.'],
      ['Supplier directory', 'Maintain supplier details and purchasing context.'],
      ['Quote comparison', 'Compare eligible quotations at equivalent quantities, including costs and delivery lead times.'],
      ['Approval controls', 'Separate request preparation and authorized review with approval history.'],
      ['Purchase orders', 'Prepare authorized printable orders and track commitments.'],
      ['Delivery receipts', 'Track partial and final deliveries and preserve correction history.'],
    ],
    previews: [
      ['Procurement manager', 'Manage approved purchasing workflows and orders.'],
      ['Department requester', 'Create and track permitted requests.'],
      ['Evergreen sidebar', 'Select a clearly different sidebar palette.'],
      ['Warm ivory sidebar', 'Use a light palette for a different environment.'],
    ],
    note:
      'ProcurePro manages purchasing operations and receiving records. The standalone product does not automatically synchronize inventory, initiate supplier payments or calculate statutory taxes.',
  },

  scheduleone: {
    name: 'ScheduleOne',
    price: 399,
    category: 'Booking & Service Management',
    tagline: 'Every booking. Every customer. One organized workspace.',
    description:
      'Organize customer records, bookings, service teams, delivery costs and job profitability.',
    overview:
      'ScheduleOne is designed for businesses delivering scheduled services and day-based appointments. Maintain customer history, assign technicians, monitor bookings, record delivery costs and confirm completed work before reviewing gross job profitability.',
    idealFor:
      'Maintenance, installation, field service, repair, cleaning, facilities and professional service teams.',
    seats: 10,
    themes: 8,
    attachments: true,
    features: [
      ['Booking calendar', 'Schedule work, view appointments and identify booking conflicts.'],
      ['Customer records', 'Organize customer contact data and recent job history.'],
      ['Service catalogue', 'Manage service rates, expected duration and estimated direct costs.'],
      ['Service team & jobs', 'Assign staff, manage job progression and review delivery history.'],
      ['Labour & cost tracking', 'Record actual labour, materials and other direct costs.'],
      ['Job profitability', 'Confirm completed work and review resulting gross job profit.'],
    ],
    previews: [
      ['Service manager dashboard', 'Review scheduling and delivery operations.'],
      ['Service technician workspace', 'View assigned jobs and record permitted time entries.'],
      ['Midnight blue sidebar', 'Change the visual environment from settings.'],
      ['Warm ivory sidebar', 'Select a distinct light sidebar.'],
    ],
    note:
      'Bookings are entered by authorized staff, not through a public customer booking portal. Gross job profit is based on recorded direct costs and is not net profit. Automatic reminders, GPS tracking and payroll are not included.',
  },

  staffco: {
    name: 'StaffCo.',
    price: 349,
    category: 'Staff & Payroll Operations',
    tagline: 'People in focus. Payroll in control.',
    description:
      'Manage employee records, attendance, leave, compensation, payroll preparation and payslips.',
    overview:
      'StaffCo. brings personnel administration and payroll recordkeeping together. Prepare periodic pay records using verified inputs, calculate gross pay, deductions and net pay, separate review from preparation and maintain a clear history of externally completed payments.',
    idealFor:
      'Businesses, HR administrators, business owners and payroll managers requiring structured employee and payroll records.',
    seats: 10,
    themes: 8,
    attachments: false,
    features: [
      ['Employee register', 'Maintain staff records, departments, status and authorized compensation details.'],
      ['Attendance', 'Record daily working, absent and off-day information and authorized corrections.'],
      ['Leave management', 'Record employee leave requests and owner approval or rejection.'],
      ['Payroll preparation', 'Prepare periodic payroll using verified allowances, bonuses, deductions and net pay calculations.'],
      ['Independent payroll review', 'Separate preparation from approval and protect reviewed records.'],
      ['Payslips & payment records', 'Release approved individual payslips and record payments completed externally.'],
    ],
    previews: [
      ['Payroll manager dashboard', 'Manage payroll preparation and authorized compensation information.'],
      ['HR administrator dashboard', 'Access personnel workflows without restricted payroll amounts.'],
      ['Sidebar personalization', 'Choose from eight visually distinct sidebar palettes.'],
    ],
    note:
      'StaffCo. is not a statutory payroll tax engine, bank payment initiator or tax-filing system. Withholding, contributions and local obligations must be verified independently. Attendance does not automatically adjust pay. Employee records do not require individual login accounts.',
  },

  clientcore: {
    name: 'ClientCore',
    price: 399,
    category: 'Client Relationships & Customer Experience',
    tagline: 'Every relationship. Room to grow.',
    description:
      'Manage customers, sales opportunities, human-led support, follow-ups and customer feedback.',
    overview:
      'ClientCore brings prospect and customer profiles, sales opportunities, human-led support cases and feedback into a structured workspace. Rule-based customer health signals help teams identify relationships requiring attention.',
    idealFor:
      'Service businesses, agencies, professional firms, account managers and customer support teams.',
    seats: 10,
    themes: 8,
    attachments: false,
    features: [
      ['Client & prospect directory', 'Store customer records, contact details and relationship history.'],
      ['Sales pipeline', 'Track sales stages, recorded values, probabilities and follow-up activities.'],
      ['Human-led support desk', 'Assign service cases, set priorities and deadlines, and track resolutions.'],
      ['Relationship health', 'Use red, orange and green rule-based indicators to identify relationships needing attention.'],
      ['Customer feedback', 'Record complaints, compliments, suggestions, ratings and staff-entered commercial signals.'],
      ['Interaction history & reporting', 'Maintain an accountable conversation record and export supported reports.'],
    ],
    previews: [
      ['Relationship manager', 'Review customer relationships, sales and commercial signals.'],
      ['Support specialist', 'Manage authorized human-led customer service cases.'],
      ['Sidebar personalization', 'Choose from eight distinct sidebar palettes.'],
    ],
    note:
      'Health signals follow transparent rules based on recorded information. Commercial estimates are entered by authorized staff, not predicted by AI. No chatbot, automated email, telephony or live customer messaging is included.',
  },

  billsledger: {
    name: 'BillsLedger',
    price: 249,
    category: 'Billing & Financial Operations',
    tagline: 'Plan commitments. Record costs. Stay in control.',
    description:
      'Prepare quotes and invoices, track payments and expenses, and manage supplier commitments and renewals.',
    overview:
      'BillsLedger gives businesses a clear operational record of customer billing, supplier obligations, recorded payments, expenses and upcoming commitments. Create branded documents, review outstanding balances and maintain a traceable renewal history.',
    idealFor:
      'Small businesses, service providers, finance administrators and business owners who need practical billing and financial records.',
    seats: 10,
    themes: 8,
    attachments: true,
    features: [
      ['Quotes & estimates', 'Prepare professional line-item quotations and convert accepted quotes to invoice drafts.'],
      ['Invoice management', 'Issue branded invoices, track balances and print or save documents as PDF.'],
      ['Payment tracking', 'Record full and partial payments, overdue amounts and correction history.'],
      ['Supplier bills', 'Organize supplier obligations, dates and recorded payments.'],
      ['Expense management', 'Categorize operating spending and maintain private supporting records.'],
      ['Agreements & renewals', 'Track commitments, renewals and occurrences, and generate linked draft supplier bills.'],
    ],
    previews: [
      ['Finance manager dashboard', 'Review financial operations and upcoming commitments.'],
      ['Financial reviewer dashboard', 'Read authorized financial records and reports.'],
      ['Sidebar personalization', 'Choose from eight saved sidebar palettes.'],
    ],
    note:
      'BillsLedger is a billing and financial operations workspace, not a statutory accounting system, bank feed, credit provider or payment processor. Payments are recorded after completion elsewhere; recurring supplier bills are generated as drafts.',
  },
}

function getProduct(slug: string) {
  return Object.prototype.hasOwnProperty.call(products, slug)
    ? products[slug]
    : undefined
}

function imagePath(slug: string, kind: 'feature' | 'preview', index: number) {
  return `/images/products/${slug}/${kind}-${String(index + 1).padStart(2, '0')}.png`
}

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) return { title: 'System not found' }

  return {
    title: `${product.name} | ${product.category}`,
    description: product.description,
    openGraph: {
      title: `${product.name} | STACKPRISMA`,
      description: product.description,
    },
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) notFound()

  const heroImage = `/images/products/${slug}/homepage-hero.png`

  const includes = [
    'One-business software licence and access to the deployed workspace',
    `${product.seats} authorized user accounts by default (operator-configurable)`,
    `Self-service branding, regional preferences and ${product.themes} sidebar palettes`,
    'Role-specific access and supported data export options',
    '500 MB configured structured database threshold',
    ...(product.attachments
      ? ['5 GB configured private attachment allowance']
      : []),
    'Setup guidance and product documentation',
  ]

  return (
    <main className="product-detail-page">

      <section className="product-detail-hero">
        <div
          className="product-detail-hero-image"
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="product-detail-hero-shade" />

        <div className="product-detail-hero-inner">
          <Link href="/products" className="product-back-link">
            <ArrowLeft size={15} /> Back to systems
          </Link>

          <div className="product-detail-heading">
            <span className="product-detail-eyebrow">
              STACKPRISMA / BUSINESS SOFTWARE
            </span>

            <span className="product-detail-category">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <p className="product-detail-tagline">
              {product.tagline}
            </p>

            <p className="product-detail-description">
              {product.description}
            </p>

            <div className="product-detail-actions">
              <Link
                href={`/contact?product=${slug}`}
                className="button button-blue"
              >
                <span>Enquire about availability</span>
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
              PLANNED ONE-TIME LICENCE
            </span>
            <RegionalPrice basePrice={product.price} />
            <p style={{ marginTop: '10px', fontSize: '0.85rem' }}>
              Hosting and optional services are separate.
            </p>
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

        <figure
          style={{
            margin: '0 0 clamp(28px, 5vw, 56px)',
            overflow: 'hidden',
            border: '1px solid #e5e4e1',
            borderRadius: '10px',
            background: '#eef1f1',
          }}
        >
          <Image
            src={heroImage}
            alt={`${product.name} main business dashboard`}
            width={1440}
            height={slug === 'assetnexus' || slug === 'scheduleone' ? 850 : 900}
            unoptimized
            style={{ display: 'block', width: '100%', height: 'auto' }}
          />
          <figcaption
            style={{
              padding: '12px 16px',
              fontSize: '0.85rem',
              color: '#4c5658',
            }}
          >
            Actual application screenshot · Fictional USD demonstration data
          </figcaption>
        </figure>

        <section className="product-overview-section">
          <div className="product-section-label">THE SYSTEM</div>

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
                WHAT IT DOES
              </div>
              <h2>
                Practical tools.
                <br />
                <em>Clearer workflows.</em>
              </h2>
            </div>

            <p>
              Explore the core capabilities and workflows of {product.name},
              shown using actual application screenshots.
            </p>
          </div>

          <div className="product-feature-grid">
            {product.features.map(([title, description], index) => (
              <article className="product-feature-card" key={title}>
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16 / 10',
                    overflow: 'hidden',
                    borderRadius: '8px',
                    marginBottom: '20px',
                    background: '#eef1f1',
                  }}
                >
                  <Image
                    src={imagePath(slug, 'feature', index)}
                    alt={`${product.name} – ${title}`}
                    fill
                    unoptimized
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    style={{ objectFit: 'contain' }}
                  />
                </div>

                <span className="product-feature-icon">
                  <CheckCircle2 size={19} strokeWidth={1.6} />
                </span>

                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="product-features-section">
          <div className="product-section-heading">
            <div>
              <div className="product-section-label">
                WORKSPACE CONTROL
              </div>
              <h2>
                Enable the right access.
                <br />
                <em>Make it your own.</em>
              </h2>
            </div>

            <p>
              {product.seats} authorized user accounts by default and{' '}
              {product.themes} sidebar palettes. Configure supported
              preferences whenever you need.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: '24px',
            }}
          >
            {product.previews.map(([title, description], index) => (
              <article className="product-feature-card" key={title}>
                <div
                  style={{
                    position: 'relative',
                    aspectRatio: '16 / 10',
                    overflow: 'hidden',
                    borderRadius: '8px',
                    background: '#eef1f1',
                    marginBottom: '18px',
                  }}
                >
                  <Image
                    src={imagePath(slug, 'preview', index)}
                    alt={`${product.name} – ${title}`}
                    fill
                    unoptimized
                    sizes="(max-width: 760px) 100vw, 50vw"
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="product-included-section">
          <div className="product-included-copy">
            <div className="product-section-label">THE LICENCE</div>

            <h2>
              One software licence.
              <br />
              <em>Your own workspace.</em>
            </h2>

            <p>
              The planned one-time software licence covers the standard
              business system. Managed hosting, optional customization and
              additional services are separate. Storage and account figures
              are configured thresholds, not guaranteed hosting entitlements.
              Purchases and activation will open after launch preparations
              are complete.
            </p>
          </div>

          <div className="product-included-list">
            {includes.map((item) => (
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
              Your business. Your data.
              <br />
              <em>Your control.</em>
            </h2>

            <p>
              Manage operations through role-specific workspaces,
              personalize your company environment and retain control
              of your records with flexible data export options.
              Preferences can be revisited whenever needed; choose your
              operating currency before monetary records are created.
            </p>

            <div className="product-customisation-points">
              <span>
                <Check size={15} /> Company name, logo and sidebar colors
              </span>
              <span>
                <Check size={15} /> Role-based access and regional preferences
              </span>
              <span>
                <Check size={15} /> Supported data exports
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
              BUSINESS SOFTWARE. WITHOUT THE UNNECESSARY COMPLEXITY.
            </span>

            <h2>
              Put a better system
              <br />
              <em>to work.</em>
            </h2>

            <p>
              Explore {product.name} and its capabilities. Contact us
              for availability or any requirements beyond the standard licence.
            </p>
          </div>

          <Link
            href={`/contact?product=${slug}`}
            className="button button-blue"
          >
            <MessageSquareText size={16} />
            <span>Enquire about availability</span>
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
