import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Users,
  Paintbrush,
  Download,
  Building2,
  ShieldCheck,
} from 'lucide-react'
import RegionalPrice from '@/components/products/RegionalPrice'

type Preview = [title: string, description: string, image: string]

type Product = {
  name: string
  price: number
  category: string
  tagline: string
  description: string
  image: string
  overview: string
  idealFor: string
  note: string
  seats: number
  themes: number
  features: Preview[]
  previews: Preview[]
  includes: string[]
}

const products: Record<string, Product> = {
  "companycore": {
    "name": "CompanyCore",
    "price": 1299,
    "category": "Integrated Business Management",
    "tagline": "One business. One connected workspace.",
    "description": "Bring inventory, procurement, bookings, staff, customer relationships and financial operations together in one connected business system.",
    "overview": "CompanyCore is one integrated application, not a bundle of six separate apps. A single login, company profile and permission system connect specialist workspaces. Confirmed cross-department handoffs link records and preserve their original source, helping teams work together without automatically exposing confidential information.",
    "idealFor": "Growing businesses that need several departments to work within one managed company environment.",
    "note": "Explicit, permission-controlled transfers connect the departments rather than automatically mirroring every record. CompanyCore is not a statutory payroll or accounting platform, a payment processor or a fully offline application.",
    "seats": 30,
    "themes": 8,
    "features": [
      [
        "Inventory & assets",
        "Manage stock movements, equipment custody, maintenance and inventory controls.",
        "/images/products/companycore/feature-01.png"
      ],
      [
        "Procurement",
        "Organize supplier quotations, approval requests, purchase orders and delivery receipts.",
        "/images/products/companycore/feature-02.png"
      ],
      [
        "Bookings & services",
        "Coordinate customers, bookings, service teams, job costs and confirmed delivery.",
        "/images/products/companycore/feature-03.png"
      ],
      [
        "Staff & payroll",
        "Organize employee records, attendance, leave, payroll preparation and payslips.",
        "/images/products/companycore/feature-04.png"
      ],
      [
        "Customer relationships",
        "Manage prospects, sales opportunities, human-led support and feedback.",
        "/images/products/companycore/feature-05.png"
      ],
      [
        "Billing & finance",
        "Prepare billing documents, record payments, manage supplier bills, expenses and renewals.",
        "/images/products/companycore/feature-06.png"
      ]
    ],
    "previews": [
      [
        "Connected workflows",
        "Confirmed, permission-controlled transfers connect source and destination records.",
        "/images/products/companycore/preview-01.png"
      ],
      [
        "Department permissions",
        "Give one user different access across authorized departments.",
        "/images/products/companycore/preview-02.png"
      ],
      [
        "Asset manager workspace",
        "See the tools relevant to inventory and assets.",
        "/images/products/companycore/preview-03.png"
      ],
      [
        "Sidebar personalization",
        "Eight visibly distinct sidebar palettes.",
        "/images/products/companycore/preview-04.png"
      ]
    ],
    "image": "/images/products/companycore/homepage-hero.png",
    "includes": [
      "One-business software licence and access to the deployed workspace",
      "30 authorized user accounts by default (operator-configurable)",
      "Self-service branding, regional preferences and 8 sidebar palettes",
      "Role-specific access and supported data export options",
      "500 MB configured structured database threshold",
      "5 GB configured private attachment allowance",
      "Setup guidance and product documentation"
    ]
  },
  "assetnexus": {
    "name": "AssetNexus",
    "price": 449,
    "category": "Inventory & Asset Management",
    "tagline": "Know what you own. Control what you use.",
    "description": "Manage stock, equipment, purchasing, maintenance and resource costs from one organized workspace.",
    "overview": "AssetNexus links multi-location stock control with physical asset custody and maintenance. Monitor available stock, incoming purchases and equipment costs, and document maintenance parts and custodians without relying on disconnected spreadsheets.",
    "idealFor": "Distributors, warehouses, facilities teams, contractors, service operations and product businesses managing valuable physical resources.",
    "note": "AssetNexus uses whole-unit stock quantities, standard-cost valuation and one company currency. It is not a full accounting or statutory inspection system; printed QR labels require a compatible scanning workflow.",
    "seats": 10,
    "themes": 6,
    "features": [
      [
        "Inventory catalogue",
        "Organize item records, SKU information and standard costs.",
        "/images/products/assetnexus/feature-01.png"
      ],
      [
        "Stock control",
        "Monitor stock balances across locations and record incoming, outgoing and transfer movements.",
        "/images/products/assetnexus/feature-02.png"
      ],
      [
        "Asset register",
        "Track individual assets, custodians, acquisition and printable QR profiles.",
        "/images/products/assetnexus/feature-03.png"
      ],
      [
        "Maintenance & spare parts",
        "Manage recurring service and linked spare parts that reduce stock when issued.",
        "/images/products/assetnexus/feature-04.png"
      ],
      [
        "Purchasing & replenishment",
        "Prepare multi-line purchase orders, receive stock and review inbound-aware reorder planning.",
        "/images/products/assetnexus/feature-05.png"
      ],
      [
        "Count approvals",
        "Submit stock counts and review independent approvals with stale-balance safeguards.",
        "/images/products/assetnexus/feature-06.png"
      ]
    ],
    "previews": [
      [
        "Asset manager dashboard",
        "Role-focused visibility into physical resources.",
        "/images/products/assetnexus/preview-01.png"
      ],
      [
        "Analyst dashboard",
        "Read-only reporting and operational visibility.",
        "/images/products/assetnexus/preview-02.png"
      ],
      [
        "Evergreen sidebar",
        "Personalize the workspace with a distinct sidebar palette.",
        "/images/products/assetnexus/preview-03.png"
      ],
      [
        "Mulberry sidebar",
        "Choose a different palette whenever needed.",
        "/images/products/assetnexus/preview-04.png"
      ]
    ],
    "image": "/images/products/assetnexus/homepage-hero.png",
    "includes": [
      "One-business software licence and access to the deployed workspace",
      "10 authorized user accounts by default (operator-configurable)",
      "Self-service branding, regional preferences and 6 sidebar palettes",
      "Role-specific access and supported data export options",
      "500 MB configured structured database threshold",
      "5 GB configured private attachment allowance",
      "Setup guidance and product documentation"
    ]
  },
  "procurepro": {
    "name": "ProcurePro",
    "price": 349,
    "category": "Procurement & Supplier Management",
    "tagline": "Buy smarter. Deliver with confidence.",
    "description": "Control buying decisions, supplier quotations, approvals, purchase orders and deliveries.",
    "overview": "ProcurePro brings the purchasing journey together, from requests and independently reviewed approvals to supplier quotations, documented orders and receiving. See approved budgets, commitments and purchasing progress without scattered spreadsheets.",
    "idealFor": "Small and growing companies, operations teams, facilities managers and procurement teams buying goods, materials and services.",
    "note": "ProcurePro manages purchasing operations and receiving records. The standalone product does not automatically synchronize inventory, initiate supplier payments or calculate statutory taxes.",
    "seats": 10,
    "themes": 8,
    "features": [
      [
        "Purchase requests",
        "Record requirements, estimated costs, priority and required delivery dates.",
        "/images/products/procurepro/feature-01.png"
      ],
      [
        "Supplier directory",
        "Maintain supplier details and purchasing context.",
        "/images/products/procurepro/feature-02.png"
      ],
      [
        "Quote comparison",
        "Compare eligible quotations at equivalent quantities, including all-in costs and delivery lead times.",
        "/images/products/procurepro/feature-03.png"
      ],
      [
        "Approval controls",
        "Separate request preparation and authorized review with approval history.",
        "/images/products/procurepro/feature-04.png"
      ],
      [
        "Purchase orders",
        "Prepare authorized printable orders and track commitments.",
        "/images/products/procurepro/feature-05.png"
      ],
      [
        "Delivery receipts",
        "Track partial and final deliveries and preserve correction history.",
        "/images/products/procurepro/feature-06.png"
      ]
    ],
    "previews": [
      [
        "Procurement manager",
        "Manage approved purchasing workflows and orders.",
        "/images/products/procurepro/preview-01.png"
      ],
      [
        "Department requester",
        "Create and track permitted requests.",
        "/images/products/procurepro/preview-02.png"
      ],
      [
        "Evergreen sidebar",
        "Select a clearly different sidebar palette.",
        "/images/products/procurepro/preview-03.png"
      ],
      [
        "Warm ivory sidebar",
        "Use a light palette for a different environment.",
        "/images/products/procurepro/preview-04.png"
      ]
    ],
    "image": "/images/products/procurepro/homepage-hero.png",
    "includes": [
      "One-business software licence and access to the deployed workspace",
      "10 authorized user accounts by default (operator-configurable)",
      "Self-service branding, regional preferences and 8 sidebar palettes",
      "Role-specific access and supported data export options",
      "500 MB configured structured database threshold",
      "5 GB configured private attachment allowance",
      "Setup guidance and product documentation"
    ]
  },
  "scheduleone": {
    "name": "ScheduleOne",
    "price": 399,
    "category": "Booking & Service Management",
    "tagline": "Every booking. Every customer. One organized workspace.",
    "description": "Organize customer records, bookings, service teams, delivery costs and job profitability.",
    "overview": "ScheduleOne is designed for businesses delivering scheduled services and day-based appointments. Maintain a customer history, assign technicians, monitor the booking calendar, record delivery costs and confirm completed work before reviewing gross job profitability.",
    "idealFor": "Maintenance, installation, field service, repair, cleaning, facilities and professional service teams coordinating appointments and jobs.",
    "note": "Bookings are entered by authorized staff, not through a public customer booking portal. Gross job profit is based on recorded direct costs; it is not net profit, payroll or statutory accounting. No automatic reminders or GPS tracking are included.",
    "seats": 10,
    "themes": 8,
    "features": [
      [
        "Booking calendar",
        "Schedule work, see day-based appointments and identify booking conflicts.",
        "/images/products/scheduleone/feature-01.png"
      ],
      [
        "Customer records",
        "Organize customer contact data and recent job history.",
        "/images/products/scheduleone/feature-02.png"
      ],
      [
        "Service catalogue",
        "Manage service rates, expected time and estimated direct costs.",
        "/images/products/scheduleone/feature-03.png"
      ],
      [
        "Service team & jobs",
        "Assign service staff, manage job progression and review delivery history.",
        "/images/products/scheduleone/feature-04.png"
      ],
      [
        "Labour & cost tracking",
        "Record actual labour, materials and other direct costs under authorized roles.",
        "/images/products/scheduleone/feature-05.png"
      ],
      [
        "Job profitability",
        "Confirm completed work and review the resulting gross job profit.",
        "/images/products/scheduleone/feature-06.png"
      ]
    ],
    "previews": [
      [
        "Service manager dashboard",
        "Review scheduling and delivery operations.",
        "/images/products/scheduleone/preview-01.png"
      ],
      [
        "Service technician workspace",
        "View assigned jobs and record permitted time entries.",
        "/images/products/scheduleone/preview-02.png"
      ],
      [
        "Midnight blue sidebar",
        "Change the visual environment from settings.",
        "/images/products/scheduleone/preview-03.png"
      ],
      [
        "Warm ivory sidebar",
        "Select a distinct light sidebar.",
        "/images/products/scheduleone/preview-04.png"
      ]
    ],
    "image": "/images/products/scheduleone/homepage-hero.png",
    "includes": [
      "One-business software licence and access to the deployed workspace",
      "10 authorized user accounts by default (operator-configurable)",
      "Self-service branding, regional preferences and 8 sidebar palettes",
      "Role-specific access and supported data export options",
      "500 MB configured structured database threshold",
      "5 GB configured private attachment allowance",
      "Setup guidance and product documentation"
    ]
  },
  "staffco": {
    "name": "StaffCo.",
    "price": 349,
    "category": "Staff & Payroll Operations",
    "tagline": "People in focus. Payroll in control.",
    "description": "Manage employee records, attendance, leave, compensation, payroll preparation and payslips.",
    "overview": "StaffCo. brings personnel administration and payroll recordkeeping together. Prepare periodic pay records using verified inputs, calculate gross pay, deductions and net pay, separate review from preparation and keep a clear history of externally completed payroll payments.",
    "idealFor": "Small and growing businesses, HR administrators, business owners and payroll managers requiring structured employee and payroll records.",
    "note": "StaffCo. is not a statutory payroll tax engine, bank payment initiator or tax-filing system. Withholding, contributions and local obligations must be verified independently. Attendance does not automatically adjust pay. Employees can be represented as records without login accounts.",
    "seats": 10,
    "themes": 8,
    "features": [
      [
        "Employee register",
        "Maintain staff records, departments, status and authorized compensation details.",
        "/images/products/staffco/feature-01.png"
      ],
      [
        "Attendance",
        "Record daily working, absent and off-day information and authorized corrections.",
        "/images/products/staffco/feature-02.png"
      ],
      [
        "Leave management",
        "Record leave requests and owner approval or rejection.",
        "/images/products/staffco/feature-03.png"
      ],
      [
        "Payroll preparation",
        "Prepare periodic payroll with verified allowances, bonuses, deductions and net pay calculations.",
        "/images/products/staffco/feature-04.png"
      ],
      [
        "Independent payroll review",
        "Separate preparation and approval, with locked reviewed records and corrections through controlled drafts.",
        "/images/products/staffco/feature-05.png"
      ],
      [
        "Payslips & payment records",
        "Release approved individual payslips and record payments completed externally.",
        "/images/products/staffco/feature-06.png"
      ]
    ],
    "previews": [
      [
        "Payroll manager dashboard",
        "Manage payroll preparation and authorized compensation information.",
        "/images/products/staffco/preview-01.png"
      ],
      [
        "HR administrator dashboard",
        "Access personnel workflows without restricted payroll amounts.",
        "/images/products/staffco/preview-02.png"
      ],
      [
        "Sidebar personalization",
        "Choose from eight visually distinct palettes.",
        "/images/products/staffco/preview-03.png"
      ]
    ],
    "image": "/images/products/staffco/homepage-hero.png",
    "includes": [
      "One-business software licence and access to the deployed workspace",
      "10 authorized user accounts by default (operator-configurable)",
      "Self-service branding, regional preferences and 8 sidebar palettes",
      "Role-specific access and supported data export options",
      "500 MB configured structured database threshold",
      "Setup guidance and product documentation"
    ]
  },
  "clientcore": {
    "name": "ClientCore",
    "price": 399,
    "category": "Client Relationships & Customer Experience",
    "tagline": "Every relationship. Room to grow.",
    "description": "Manage customers, sales opportunities, human-led support, follow-ups and customer feedback.",
    "overview": "ClientCore brings prospect and customer profiles, sales opportunities, human-led service cases and relationship feedback into a structured customer workspace. Rule-based health signals help teams identify records that require attention, while authorized users can record commercial opportunities and retention risks.",
    "idealFor": "Service businesses, agencies, professional firms, account managers and teams seeking organized sales follow-up and human-led customer support.",
    "note": "Health signals follow transparent rules based on recorded information; commercial estimates are entered by authorized staff, not predicted by AI. No chatbot, automated emailing, telephony or live customer messaging is included.",
    "seats": 10,
    "themes": 8,
    "features": [
      [
        "Client & prospect directory",
        "Store customer records, contact details and linked relationship history.",
        "/images/products/clientcore/feature-01.png"
      ],
      [
        "Sales pipeline",
        "Track sales stages, recorded values, probabilities and follow-up activities.",
        "/images/products/clientcore/feature-02.png"
      ],
      [
        "Human-led support desk",
        "Assign service cases, set priorities and deadlines, and track resolutions.",
        "/images/products/clientcore/feature-03.png"
      ],
      [
        "Relationship health",
        "Use red, orange and green rule-based indicators to identify relationships needing attention.",
        "/images/products/clientcore/feature-04.png"
      ],
      [
        "Customer feedback",
        "Record complaints, compliments, suggestions, ratings and staff-entered commercial signals.",
        "/images/products/clientcore/feature-05.png"
      ],
      [
        "Interaction history & reporting",
        "Maintain an accountable conversation record and export supported reports.",
        "/images/products/clientcore/feature-06.png"
      ]
    ],
    "previews": [
      [
        "Relationship manager",
        "Review customer relationships, sales and commercial signals.",
        "/images/products/clientcore/preview-01.png"
      ],
      [
        "Support specialist",
        "Manage authorized human-led service cases.",
        "/images/products/clientcore/preview-02.png"
      ],
      [
        "Sidebar personalization",
        "Eight distinct sidebar palettes.",
        "/images/products/clientcore/preview-03.png"
      ]
    ],
    "image": "/images/products/clientcore/homepage-hero.png",
    "includes": [
      "One-business software licence and access to the deployed workspace",
      "10 authorized user accounts by default (operator-configurable)",
      "Self-service branding, regional preferences and 8 sidebar palettes",
      "Role-specific access and supported data export options",
      "500 MB configured structured database threshold",
      "Setup guidance and product documentation"
    ]
  },
  "billsledger": {
    "name": "BillsLedger",
    "price": 249,
    "category": "Billing & Financial Operations",
    "tagline": "Plan commitments. Record costs. Stay in control.",
    "description": "Prepare quotes and invoices, track payments and expenses, and manage supplier commitments and renewals.",
    "overview": "BillsLedger gives businesses a clear operational record of customer billing, supplier obligations, recorded payments, expenses and upcoming commitments. Create branded documents, review outstanding balances and track renewals with draft billing occurrences and clear history.",
    "idealFor": "Small businesses, service providers, finance administrators and business owners who need practical billing, expense and supplier-commitment records.",
    "note": "BillsLedger is a billing and financial operations workspace, not a statutory accounting system, bank feed, credit or loan provider, or payment processor. Payments are recorded after completion elsewhere; linked recurring supplier bills are generated as drafts.",
    "seats": 10,
    "themes": 8,
    "features": [
      [
        "Quotes & estimates",
        "Prepare professional line-item quotations and convert accepted quotes to invoice drafts.",
        "/images/products/billsledger/feature-01.png"
      ],
      [
        "Invoice management",
        "Issue branded invoices, track balances and print or save documents as PDF.",
        "/images/products/billsledger/feature-02.png"
      ],
      [
        "Payment tracking",
        "Record full and partial payments, overdue amounts and correction history.",
        "/images/products/billsledger/feature-03.png"
      ],
      [
        "Supplier bills",
        "Organize supplier obligations, dates and recorded payments.",
        "/images/products/billsledger/feature-04.png"
      ],
      [
        "Expense management",
        "Categorize operating spending and maintain private supporting records.",
        "/images/products/billsledger/feature-05.png"
      ],
      [
        "Agreements & renewals",
        "Track commitments and renewals, review occurrences and explicitly generate linked draft supplier bills.",
        "/images/products/billsledger/feature-06.png"
      ]
    ],
    "previews": [
      [
        "Finance manager dashboard",
        "Review financial operations and upcoming commitments.",
        "/images/products/billsledger/preview-01.png"
      ],
      [
        "Financial reviewer dashboard",
        "Read authorized financial records and reports.",
        "/images/products/billsledger/preview-02.png"
      ],
      [
        "Sidebar personalization",
        "Eight saved palettes to suit the company environment.",
        "/images/products/billsledger/preview-03.png"
      ]
    ],
    "image": "/images/products/billsledger/homepage-hero.png",
    "includes": [
      "One-business software licence and access to the deployed workspace",
      "10 authorized user accounts by default (operator-configurable)",
      "Self-service branding, regional preferences and 8 sidebar palettes",
      "Role-specific access and supported data export options",
      "500 MB configured structured database threshold",
      "5 GB configured private attachment allowance",
      "Setup guidance and product documentation"
    ]
  }
}

function getProduct(slug: string) {
  return Object.prototype.hasOwnProperty.call(products, slug)
    ? products[slug]
    : undefined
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
      images: [product.image],
    },
  }
}

function ScreenshotCard({ product, preview }: { product: Product; preview: Preview }) {
  const [title, description, image] = preview

  return (
    <article className="sp-detail-screen-card">
      <a
        className="sp-detail-screen-link"
        href={image}
        target="_blank"
        rel="noreferrer"
        aria-label={`View full screenshot: ${product.name} — ${title} (opens in a new tab)`}
      >
        <div className="sp-detail-screen-media">
          <Image
            src={image}
            alt={`${product.name} — ${title}`}
            fill
            unoptimized
            sizes="(max-width: 620px) 90vw, (max-width: 1000px) 45vw, 30vw"
          />
        </div>
        <div className="sp-detail-screen-body">
          <h3>{title}<ArrowUpRight size={16} aria-hidden="true" /></h3>
          <p>{description}</p>
        </div>
      </a>
    </article>
  )
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) notFound()

  return (
    <main className="sp-sales-page sp-sales-detail">
      <section className="sp-sales-hero sp-detail-hero">
        <div className="sp-sales-container">
          <nav className="sp-sales-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><ChevronRight size={14} aria-hidden="true" />
            <Link href="/products">Business systems</Link><ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{product.name}</span>
          </nav>
          <div className="sp-sales-hero-grid sp-detail-hero-grid">
            <div className="sp-sales-hero-copy">
              <p className="sp-sales-kicker">{product.category}</p>
              <h1>{product.name}</h1>
              <p className="sp-detail-tagline">{product.tagline}</p>
              <p className="sp-sales-hero-desc">{product.description}</p>

              <div className="sp-detail-price">
                <div>
                  <span className="sp-detail-price-label">Planned one-time licence</span>
                  <div className="sp-detail-regional-price"><RegionalPrice basePrice={product.price} /></div>
                </div>
                <div className="sp-detail-price-meta">
                  <span><Check size={14} aria-hidden="true" /> One business licence</span>
                  <span><Check size={14} aria-hidden="true" /> {product.seats} accounts by default</span>
                </div>
              </div>

              <div className="sp-sales-actions">
                <Link href={`/contact?product=${slug}`} className="sp-sales-button sp-sales-button-primary">
                  Enquire about availability <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <a href="#features" className="sp-sales-button sp-sales-button-outline">
                  Explore features <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="sp-sales-hero-note">Hosting and optional services are separate. Checkout is not yet open.</p>
            </div>

            <a
              href={product.image}
              target="_blank"
              rel="noreferrer"
              className="sp-sales-hero-preview sp-detail-hero-preview"
              aria-label={`View the full ${product.name} dashboard screenshot (opens in a new tab)`}
            >
              <div className="sp-sales-preview-top">
                <span><span className="sp-sales-dot" /> {product.name}</span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </div>
              <Image
                src={product.image}
                alt={`${product.name} main dashboard with fictional demonstration data`}
                width={1440}
                height={slug === 'assetnexus' || slug === 'scheduleone' ? 850 : 900}
                unoptimized
                priority
              />
              <div className="sp-sales-preview-bottom">
                <span>Actual software preview · Demo data in USD</span>
                <span>View full size <ArrowUpRight size={14} aria-hidden="true" /></span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <div className="sp-sales-value-strip">
        <div className="sp-sales-container sp-sales-values">
          <div className="sp-sales-value"><Building2 size={23} aria-hidden="true" /><div><strong>One business licence</strong><p>One dedicated workspace.</p></div></div>
          <div className="sp-sales-value"><Users size={23} aria-hidden="true" /><div><strong>{product.seats} authorized accounts</strong><p>Included by default.</p></div></div>
          <div className="sp-sales-value"><Paintbrush size={23} aria-hidden="true" /><div><strong>{product.themes} sidebar palettes</strong><p>Personalize your workspace.</p></div></div>
          <div className="sp-sales-value"><Download size={23} aria-hidden="true" /><div><strong>Supported data exports</strong><p>Retain control of your records.</p></div></div>
        </div>
      </div>

      <section className="sp-sales-section sp-sales-light sp-detail-overview">
        <div className="sp-sales-container sp-detail-overview-grid">
          <div>
            <p className="sp-sales-kicker">Built for real business operations</p>
            <h2>A clearer way<br /><em>to work.</em></h2>
          </div>
          <div className="sp-detail-overview-copy">
            <p>{product.overview}</p>
            <div className="sp-detail-ideal">
              <span className="sp-detail-ideal-icon"><Users size={20} strokeWidth={1.7} aria-hidden="true" /></span>
              <div><strong>Best suited for</strong><p>{product.idealFor}</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-sales-section sp-sales-light sp-detail-features" id="features">
        <div className="sp-sales-container">
          <div className="sp-sales-section-head">
            <div>
              <p className="sp-sales-kicker">Core capabilities</p>
              <h2>See exactly what<br className="sp-sales-desktop-break" /> <em>{product.name} can do.</em></h2>
              <p>Explore the actual tools and workflows. Select any screenshot to inspect the full interface.</p>
            </div>
          </div>
          <div className="sp-detail-screen-grid">
            {product.features.map(preview => <ScreenshotCard key={preview[0]} product={product} preview={preview} />)}
          </div>
        </div>
      </section>

      <section className="sp-sales-section sp-sales-light sp-detail-workspace" id="workspace">
        <div className="sp-sales-container">
          <div className="sp-sales-section-head">
            <div>
              <p className="sp-sales-kicker">Your business. Your data. Your control.</p>
              <h2>Make your workspace <em>your own.</em></h2>
              <p>Give authorized team members the right access, set your logo and company name, choose a sidebar palette and revisit supported preferences whenever you need.</p>
            </div>
          </div>
          <div className={`sp-detail-screen-grid sp-detail-preview-grid sp-detail-preview-count-${product.previews.length}`}>
            {product.previews.map(preview => <ScreenshotCard key={preview[0]} product={product} preview={preview} />)}
          </div>
          <p className="sp-sales-fineprint">Choose your operating currency before creating monetary records. Export supported information in the formats available in the system.</p>
        </div>
      </section>

      <section className="sp-sales-section sp-sales-light sp-detail-licence-section" id="licence">
        <div className="sp-sales-container">
          <div className="sp-detail-licence">
            <div className="sp-detail-licence-copy">
              <p className="sp-sales-kicker">Know what you are choosing</p>
              <h2>One software licence.<br /><em>Your own workspace.</em></h2>
              <p>The planned one-time software licence covers the standard business system. Managed hosting, optional customization and additional services are separate.</p>
              <div className="sp-detail-price">
                <div>
                  <span className="sp-detail-price-label">Planned one-time licence</span>
                  <div className="sp-detail-regional-price"><RegionalPrice basePrice={product.price} /></div>
                </div>
              </div>
              <Link href={`/contact?product=${slug}`} className="sp-sales-button sp-sales-button-primary">
                Enquire about {product.name} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <p className="sp-detail-licence-note">Purchases and activation will open after launch preparations are complete.</p>
            </div>
            <div className="sp-detail-licence-items">
              <h3>Included with your licence</h3>
              <ul>
                {product.includes.map(item => <li key={item}><Check size={17} aria-hidden="true" /><span>{item}</span></li>)}
              </ul>
              <p>Storage and account figures are configured thresholds, not guaranteed hosting entitlements.</p>
            </div>
          </div>

          <aside className="sp-detail-important">
            <ShieldCheck size={24} strokeWidth={1.7} aria-hidden="true" />
            <div><h3>Before you choose</h3><p>{product.note}</p></div>
          </aside>
        </div>
      </section>

      <section className="sp-sales-section sp-sales-ink sp-detail-final">
        <div className="sp-sales-container sp-sales-final">
          <div>
            <p className="sp-sales-kicker">Build. Organize. Grow.</p>
            <h2>Give your business a<br /><em>better way to work.</em></h2>
            <p>Explore our business systems, or discuss a custom software project tailored to your requirements.</p>
          </div>
          <div className="sp-sales-final-actions">
            <Link href="/products" className="sp-sales-button sp-sales-button-primary">Compare all systems <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link href="/contact" className="sp-sales-text-link">Discuss a custom project <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  )
}
