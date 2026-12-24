'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, ChevronRight, ShieldCheck, Settings2, Download, Layers3, Building2, Boxes, Truck, CalendarDays, Users, ContactRound, Receipt } from 'lucide-react'
import { useState } from 'react'
import { useLocale } from '@/components/providers/LocaleProvider'
import { formatSystemPrice } from '@/lib/pricing'

const products = [
{
  "slug": "companycore",
  "name": "CompanyCore",
  "price": 1299,
  "category": "Integrated business management",
  "benefit": "Connect your entire business.",
  "description": "Bring inventory, purchasing, bookings, staff, customer relationships and billing together in one connected application.",
  "features": [
    "Six connected departments",
    "One company profile and login",
    "Permission-controlled handoffs"
  ],
  "audience": "Growing businesses managing several departments",
  "seats": 30,
  "image": "/images/products/companycore/homepage-hero.png",
  "icon": Building2
},
{
  "slug": "assetnexus",
  "name": "AssetNexus",
  "price": 449,
  "category": "Inventory & asset management",
  "benefit": "Know what you own, and where it is.",
  "description": "Control stock across locations, equipment custody, maintenance and resource costs in one organized workspace.",
  "features": [
    "Stock levels and movements",
    "Asset register and maintenance",
    "Reorder planning and receiving"
  ],
  "audience": "Retail, warehouse and asset-heavy businesses",
  "seats": 10,
  "image": "/images/products/assetnexus/homepage-hero.png",
  "icon": Boxes
},
{
  "slug": "procurepro",
  "name": "ProcurePro",
  "price": 349,
  "category": "Purchasing & suppliers",
  "benefit": "Make every purchase accountable.",
  "description": "Move from scattered requests to organized buying decisions, quotations, approvals and delivery records.",
  "features": [
    "Supplier quote comparison",
    "Purchase approvals and orders",
    "Delivery and receiving records"
  ],
  "audience": "Procurement and operations teams",
  "seats": 10,
  "image": "/images/products/procurepro/homepage-hero.png",
  "icon": Truck
},
{
  "slug": "scheduleone",
  "name": "ScheduleOne",
  "price": 399,
  "category": "Bookings & service management",
  "benefit": "Turn a busy schedule into organized delivery.",
  "description": "Coordinate bookings, customer records, service teams and recorded job costs without scattered calendars.",
  "features": [
    "Service booking calendar",
    "Customer and job records",
    "Direct job costs and gross profit"
  ],
  "audience": "Service, installation and appointment-based businesses",
  "seats": 10,
  "image": "/images/products/scheduleone/homepage-hero.png",
  "icon": CalendarDays
},
{
  "slug": "staffco",
  "name": "StaffCo.",
  "price": 349,
  "category": "Staff & payroll operations",
  "benefit": "Keep your people operations in order.",
  "description": "Organize staff records, attendance, leave, compensation and payroll preparation without disconnected employee files.",
  "features": [
    "Employee records and administration",
    "Attendance and leave",
    "Payroll preparation and payslips"
  ],
  "audience": "Business owners and HR teams",
  "seats": 10,
  "image": "/images/products/staffco/homepage-hero.png",
  "icon": Users
},
{
  "slug": "clientcore",
  "name": "ClientCore",
  "price": 399,
  "category": "Customer relationships & support",
  "benefit": "Give every customer the attention they deserve.",
  "description": "Keep customer histories, sales opportunities, follow-ups, support cases and feedback organized in one place.",
  "features": [
    "Customer directory and opportunities",
    "Human-led support and follow-ups",
    "Feedback and commercial signals"
  ],
  "audience": "Agencies, service firms and customer-facing teams",
  "seats": 10,
  "image": "/images/products/clientcore/homepage-hero.png",
  "icon": ContactRound
},
{
  "slug": "billsledger",
  "name": "BillsLedger",
  "price": 249,
  "category": "Billing & financial operations",
  "benefit": "Stay on top of money moving in and out.",
  "description": "Prepare billing documents, record payments, track expenses and manage supplier bills and renewal commitments.",
  "features": [
    "Quotes, invoices and payments",
    "Supplier bills and expenses",
    "Agreements and renewals"
  ],
  "audience": "Small businesses and finance administrators",
  "seats": 10,
  "image": "/images/products/billsledger/homepage-hero.png",
  "icon": Receipt
}
]

function formatPrice(price: number, currency: string) {
  const usd = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
  try {
    const formatted = formatSystemPrice(price, currency)
    if (!formatted.amount || /undefined|NaN/i.test(String(formatted.amount))) return `${usd} (USD base)`
    return formatted.isRegional ? formatted.amount : `${formatted.amount} (USD base)`
  } catch {
    return `${usd} (USD base)`
  }
}

type Product = (typeof products)[number]

function ProductCard({ product, currency, image }: { product: Product; currency: string; image?: string }) {
  const Icon = product.icon
  return (
    <Link className="sp-sales-product-card" href={`/products/${product.slug}`} id={product.slug}>
      <div className={`sp-sales-card-media sp-sales-media-${product.slug}`}>
        <img src={image || product.image} alt={`${product.name} software interface`} loading="lazy" />
      </div>
      <div className="sp-sales-card-body">
        <div className="sp-sales-card-top">
          <span className="sp-sales-product-icon"><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></span>
          <ArrowUpRight size={20} className="sp-sales-card-arrow" aria-hidden="true" />
        </div>
        <span className="sp-sales-label">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="sp-sales-card-benefit">{product.benefit}</p>
        <p className="sp-sales-card-desc">{product.description}</p>
        <ul className="sp-sales-features">
          {product.features.map(feature => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}
        </ul>
        <div className="sp-sales-card-audience"><strong>Best for</strong> {product.audience}<span className="sp-sales-account-note">{product.seats} authorized accounts included by default</span></div>
        <div className="sp-sales-price-row">
          <div><span className="sp-sales-price-label">Planned one-time licence</span><strong className="sp-sales-price">{formatPrice(product.price, currency)}</strong></div>
          <span className="sp-sales-card-cta">View system <ArrowRight size={16} aria-hidden="true" /></span>
        </div>
      </div>
    </Link>
  )
}

function ValueStrip() {
  const values = [
    { icon: Layers3, title: 'One-time software licence', description: 'Clear planned pricing.' },
    { icon: Settings2, title: 'Make it your own', description: 'Branding and supported preferences.' },
    { icon: ShieldCheck, title: 'Role-specific access', description: 'Give your team the right tools.' },
    { icon: Download, title: 'Control your records', description: 'Export supported business data.' },
  ]
  return (
    <div className="sp-sales-value-strip">
      <div className="sp-sales-container sp-sales-values">
        {values.map(value => {
          const Icon = value.icon
          return <div className="sp-sales-value" key={value.title}><Icon size={23} strokeWidth={1.7} aria-hidden="true" /><div><strong>{value.title}</strong><p>{value.description}</p></div></div>
        })}
      </div>
    </div>
  )
}

const [flagship, ...specialists] = products

function InvestmentCalculator() {
  const [slug, setSlug] = useState('companycore')
  const [hours, setHours] = useState('')
  const [rate, setRate] = useState('')
  const selected = products.find(p => p.slug === slug) || flagship
  const h = Number(hours)
  const r = Number(rate)
  const valid = hours.trim() !== '' && rate.trim() !== '' && Number.isFinite(h) && Number.isFinite(r) && h >= 0 && h <= 168 && r >= 0 && r <= 100000
  const usd = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount)
  return (
    <section className="sp-sales-investment" aria-labelledby="investment-title">
      <div className="sp-sales-investment-copy">
        <p className="sp-sales-kicker">Evaluate your investment</p>
        <h2 id="investment-title">What is your team's <em>time worth?</em></h2>
        <p>Estimate the value of time you believe a more organized workflow could free up. Use your own assumptions, not a promised saving.</p>
      </div>
      <div className="sp-sales-calculator">
        <label>System
          <select value={slug} onChange={e => setSlug(e.target.value)}>
            {products.map(product => <option value={product.slug} key={product.slug}>{product.name} — {usd(product.price)} USD</option>)}
          </select>
        </label>
        <div className="sp-sales-calculator-fields">
          <label>Estimated hours freed per week<input type="number" min="0" max="168" step="0.5" value={hours} onChange={e => setHours(e.target.value)} placeholder="e.g. 3" /></label>
          <label>Value of one hour (USD)<input type="number" min="0" max="100000" step="0.01" value={rate} onChange={e => setRate(e.target.value)} placeholder="e.g. 15" /></label>
        </div>
        <div className="sp-sales-calculator-result" aria-live="polite"><span>Estimated annual time value</span><strong>{valid ? usd(h * r * 52) : '—'}</strong><p>Planned licence: {usd(selected.price)} USD. {valid && h * r >= 0.01 ? `Licence-only equivalent: ${Math.ceil(selected.price / (h * r)).toLocaleString('en-US')} weeks at your estimate.` : valid ? 'No meaningful licence-only equivalent at this estimate.' : 'Enter both values to calculate.'}</p></div>
        <p className="sp-sales-calculator-note">Illustrative only. Time value is not necessarily cash saved. Actual results vary; hosting, setup and other costs are excluded. USD basis for comparison.</p>
        <Link className="sp-sales-button sp-sales-button-dark" href={`/products/${selected.slug}`}>Review {selected.name} <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  )
}

const questions = [
  ['Should I choose CompanyCore or a specialist system?', 'Choose a specialist system when you need one focused department. CompanyCore is one integrated product for businesses that need several departments, with shared company settings, access permissions and confirmed record transfers. It is not a bundle of separate downloads.'],
  ['What does the one-time licence cover?', 'The planned price covers the standard software licence for one business and the included account allowance. Hosting and optional services are separate. Review the individual system page for the precise inclusions and limitations before purchasing.'],
  ['Can I personalize the software after setup?', 'Yes. Supported branding and appearance settings can be changed after setup. Choose your company name, logo, sidebar appearance and supported regional preferences. Financial operating currency needs to be set before financial records are created.'],
  ['Does every employee need a login?', 'No. Authorized staff need accounts only when they use the system. Employee records do not automatically need a login. Check the product page for its included user allowance.'],
  ['Can I see the software before purchasing?', 'Yes. Every product page contains actual interface screenshots and feature descriptions. Product checkout and activation will open once launch preparations are complete.'],
]

export default function ProductsCatalogue() {
  const { currency } = useLocale()

  return (
    <main className="sp-sales-page sp-sales-catalogue">
      <section className="sp-sales-hero sp-sales-catalogue-hero">
        <div className="sp-sales-container">
          <div className="sp-sales-breadcrumb"><Link href="/">Home</Link><ChevronRight size={14} aria-hidden="true" /><span>Business systems</span></div>
          <div className="sp-sales-catalogue-hero-grid">
            <div><p className="sp-sales-kicker">Build. Organize. Grow.</p><h1>More control.<br /><em>Better business.</em></h1></div>
            <div><p className="sp-sales-hero-desc">Find the software that fits the way your business works. Six specialist systems for focused operations, or CompanyCore to bring your departments together.</p><div className="sp-sales-actions"><a href="#systems" className="sp-sales-button sp-sales-button-primary">Compare the systems <ArrowRight size={17} aria-hidden="true" /></a><Link href="/products/companycore" className="sp-sales-button sp-sales-button-outline">Explore CompanyCore <ArrowUpRight size={17} aria-hidden="true" /></Link></div></div>
          </div>
        </div>
      </section>
      <ValueStrip />
      <section className="sp-sales-section sp-sales-light" id="systems">
        <div className="sp-sales-container">
          <div className="sp-sales-section-head"><div><p className="sp-sales-kicker">One integrated system</p><h2>Everything in <em>one place.</em></h2><p>For businesses that need more than one department, CompanyCore connects six specialist workspaces in one application.</p></div></div>
          <Link href="/products/companycore" className="sp-sales-flagship" id="companycore">
            <div className="sp-sales-flagship-copy">
              <span className="sp-sales-label">Integrated business management</span><h3>CompanyCore</h3><p className="sp-sales-flagship-tagline">One business. One connected workspace.</p>
              <p>Bring inventory, purchasing, appointments, staff, customer relationships and billing together in one company environment, with a shared login and permission-controlled workflows.</p>
              <div className="sp-sales-department-list">{specialists.map(p => <span key={p.slug}><Check size={14} aria-hidden="true" />{p.category}</span>)}</div>
              <div className="sp-sales-flagship-price"><div><span className="sp-sales-price-label">Planned one-time licence</span><strong className="sp-sales-price">{formatPrice(flagship.price, currency)}</strong></div><span className="sp-sales-button sp-sales-button-primary">Explore CompanyCore <ArrowUpRight size={17} aria-hidden="true" /></span></div>
              <p className="sp-sales-flagship-note">30 authorized user accounts included by default. One business licence.</p>
            </div>
            <div className="sp-sales-flagship-image"><img src={flagship.image} alt="CompanyCore integrated business management dashboard" fetchPriority="high" /></div>
          </Link>

          <div className="sp-sales-section-head sp-sales-specialist-heading" id="specialists"><div><p className="sp-sales-kicker">Six specialist systems</p><h2>Focus on what <em>matters most.</em></h2><p>Choose a purpose-built workspace for the part of your business that needs more visibility and structure.</p></div></div>
          <nav className="sp-sales-category-nav" aria-label="Jump to a specialist system">
            {specialists.map(p => <a key={p.slug} href={`#${p.slug}`}>{p.name}<ChevronRight size={14} aria-hidden="true" /></a>)}
          </nav>
          <div className="sp-sales-product-grid">{specialists.map(product => <ProductCard key={product.slug} product={product} currency={currency} />)}</div>
          <p className="sp-sales-fineprint">All prices are planned one-time software licences for one business. Hosting and optional services may cost extra. Checkout and activation are not yet open. See individual system pages for account allowances, limitations and inclusions.</p>
          <InvestmentCalculator />
        </div>
      </section>

      <section className="sp-sales-section sp-sales-ink">
        <div className="sp-sales-container sp-sales-faq">
          <div><p className="sp-sales-kicker">Before you choose</p><h2>Clear answers.<br /><em>Confident decisions.</em></h2><p>Know what you are choosing and what it includes, without a complicated sales process.</p></div>
          <div className="sp-sales-faq-list">{questions.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>
        </div>
      </section>
      <section className="sp-sales-section sp-sales-light">
        <div className="sp-sales-container sp-sales-final sp-sales-catalogue-final"><div><p className="sp-sales-kicker">Tailored to your business</p><h2>Need a different <em>solution?</em></h2><p>If our ready-made systems do not fit your requirements, explore a custom software project with STACKPRISMA.</p></div><Link href="/contact" className="sp-sales-button sp-sales-button-dark">Discuss a custom project <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      </section>
    </main>
  )
}
