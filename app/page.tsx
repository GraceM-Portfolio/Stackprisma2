'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, ChevronRight, ShieldCheck, Settings2, Download, Layers3, Building2, Boxes, CalendarDays, LayoutDashboard, Route, Network } from 'lucide-react'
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

export default function HomePage() {
  const { currency } = useLocale()
  return (
    <main className="sp-sales-page sp-sales-home">
      <section className="sp-sales-hero sp-sales-home-hero">
        <div className="sp-sales-container sp-sales-hero-grid">
          <div className="sp-sales-hero-copy">
            <p className="sp-sales-kicker">Build. Organize. Grow.</p>
            <h1>Run your business.<br /><em>Not your spreadsheets.</em></h1>
            <p className="sp-sales-hero-desc">Business software. Without the unnecessary complexity. Give your team one organized place to manage the work that keeps your business moving.</p>
            <div className="sp-sales-actions">
              <Link href="/products" className="sp-sales-button sp-sales-button-primary">Find your system <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/products/companycore" className="sp-sales-button sp-sales-button-outline">Explore CompanyCore <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <p className="sp-sales-hero-note">Explore actual product previews before choosing your workspace.</p>
          </div>
          <Link href="/products/companycore" className="sp-sales-hero-preview">
            <div className="sp-sales-preview-top"><span><span className="sp-sales-dot" /> CompanyCore</span><ArrowUpRight size={19} aria-hidden="true" /></div>
            <img src="/images/products/companycore/homepage-hero.png" alt="Actual CompanyCore business overview showing its connected management workspaces" fetchPriority="high" />
            <div className="sp-sales-preview-bottom"><span>One business. One connected workspace.</span><span>View product <ChevronRight size={15} aria-hidden="true" /></span></div>
          </Link>
        </div>
      </section>

      <ValueStrip />

      <section className="sp-sales-section sp-sales-light" id="products">
        <div className="sp-sales-container">
          <div className="sp-sales-section-head">
            <div><p className="sp-sales-kicker">Business management systems</p><h2>Find the system that<br className="sp-sales-desktop-break" /> fits your <em>business.</em></h2><p>Choose a focused workspace for one part of your operations, or bring multiple departments together in CompanyCore.</p></div>
            <Link href="/products" className="sp-sales-button sp-sales-button-dark">Explore all seven systems <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="sp-sales-product-grid sp-sales-home-products">
            {products.map(product => <ProductCard key={product.slug} product={product} currency={currency} image={product.slug === 'companycore' ? '/images/products/companycore/preview-01.png' : undefined} />)}
          </div>
          <p className="sp-sales-fineprint">Planned one-time licence prices. Hosting and optional services may cost extra. Checkout and activation are not yet open.</p>
        </div>
      </section>

      <section className="sp-sales-section sp-sales-ink">
        <div className="sp-sales-container sp-sales-impact">
          <div className="sp-sales-impact-copy"><p className="sp-sales-kicker">A better way to work</p><h2>Stop losing visibility<br />as your business <em>grows.</em></h2><p>When important records live in different places, it becomes harder to know what needs attention. Give your team a clear system for the work they do every day.</p><Link href="/products" className="sp-sales-text-link">Discover your workspace <ArrowRight size={17} aria-hidden="true" /></Link></div>
          <div className="sp-sales-impact-list">
            <div><LayoutDashboard size={28} strokeWidth={1.6} aria-hidden="true" /><div><h3>See what needs attention</h3><p>Review relevant records and dashboards instead of relying on scattered updates.</p></div></div>
            <div><Route size={28} strokeWidth={1.6} aria-hidden="true" /><div><h3>Give everyday work a clear process</h3><p>Organize responsibilities, records and approved workflows in a dedicated workspace.</p></div></div>
            <div><Network size={28} strokeWidth={1.6} aria-hidden="true" /><div><h3>Grow without adding unnecessary complexity</h3><p>Choose the right specialist system today, or explore CompanyCore when multiple departments need to work together.</p></div></div>
          </div>
        </div>
      </section>

      <section className="sp-sales-section sp-sales-light" id="process">
        <div className="sp-sales-container">
          <div className="sp-sales-section-head"><div><p className="sp-sales-kicker">Your business. Your data. Your control.</p><h2>Make it <em>yours.</em></h2><p>Manage your operations through role-specific workspaces, personalize your company environment and retain control of your business records with supported export options.</p></div></div>
          <div className="sp-sales-personalize">
            <div className="sp-sales-personalize-image"><img src="/images/products/companycore/preview-04.png" alt="CompanyCore customizable sidebar palettes shown side by side" loading="lazy" /></div>
            <div className="sp-sales-personalize-copy">
              <div><Settings2 size={24} strokeWidth={1.7} aria-hidden="true" /><div><h3>Your company, not someone else's.</h3><p>Set your company name, logo, sidebar theme and supported regional preferences. Change branding and supported settings when needed.</p></div></div>
              <div><ShieldCheck size={24} strokeWidth={1.7} aria-hidden="true" /><div><h3>Access built around responsibilities.</h3><p>Give authorized team members access appropriate to their roles, without requiring every employee record to have a login.</p></div></div>
              <div><Download size={24} strokeWidth={1.7} aria-hidden="true" /><div><h3>Your records remain accessible.</h3><p>Use the supported exports available in each system to retain portable records and reports.</p></div></div>
              <Link href="/products" className="sp-sales-button sp-sales-button-dark">Compare systems <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sp-sales-section sp-sales-ink" id="services">
        <div className="sp-sales-container sp-sales-final">
          <div><p className="sp-sales-kicker">Custom software & digital solutions</p><h2>Need something<br /><em>more specific?</em></h2><p>Beyond our ready-made business systems, STACKPRISMA designs websites, web applications and custom integrations around your requirements.</p></div>
          <div className="sp-sales-final-actions"><Link href="/contact" className="sp-sales-button sp-sales-button-primary">Discuss your project <ArrowUpRight size={17} aria-hidden="true" /></Link><Link href="/products" className="sp-sales-text-link">Browse our business systems <ArrowRight size={17} aria-hidden="true" /></Link></div>
        </div>
      </section>
    </main>
  )
}
