import Link from 'next/link'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardList,
  PackageCheck,
  UsersRound,
} from 'lucide-react'

const products = [
  {
    number: '01',
    slug: 'clientflow',
    name: 'ClientFlow',
    category: 'CRM & SALES MANAGEMENT',
    description:
      'Bring leads, customer relationships and sales activity into one organised workspace. Keep opportunities moving and follow-ups in view.',
    capabilities: ['Lead management', 'Sales pipeline', 'Customer records'],
    icon: UsersRound,
  },
  {
    number: '02',
    slug: 'collectos',
    name: 'CollectOS',
    category: 'INVOICING & BUSINESS FINANCE',
    description:
      'Manage quotes, invoices, customer payments, business expenses and bills with a clearer view of everyday finances.',
    capabilities: ['Quotes & invoices', 'Payment tracking', 'Expense records'],
    icon: ChartNoAxesCombined,
  },
  {
    number: '03',
    slug: 'projectdesk',
    name: 'ProjectDesk',
    category: 'PROJECT & CLIENT DELIVERY',
    description:
      'Coordinate projects, tasks, milestones, client approvals and deliverables from kickoff through to handover.',
    capabilities: ['Project tracking', 'Client approvals', 'Team collaboration'],
    icon: ClipboardList,
  },
  {
    number: '04',
    slug: 'bookflow',
    name: 'BookFlow',
    category: 'APPOINTMENT & BOOKING MANAGEMENT',
    description:
      'Manage appointment schedules, availability and customer bookings in one straightforward system.',
    capabilities: ['Booking calendar', 'Availability settings', 'Customer records'],
    icon: CalendarDays,
  },
  {
    number: '05',
    slug: 'stockpilot',
    name: 'StockPilot',
    category: 'INVENTORY & PURCHASE ORDERS',
    description:
      'Keep track of products, stock levels, suppliers and purchase orders so you can make more informed inventory decisions.',
    capabilities: ['Stock tracking', 'Supplier management', 'Purchase orders'],
    icon: PackageCheck,
  },
]

export const metadata = {
  title: 'Products | STACKPRISMA',
  description:
    'Explore practical business systems for customer management, finance, project delivery, bookings and inventory.',
}

export default function ProductsPage() {
  return (
    <main className="sp-products-page">
      <section className="sp-products-hero">
        <div className="sp-products-container">
          <div className="sp-products-breadcrumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <span>PRODUCTS</span>
          </div>

          <div className="sp-products-hero-grid">
            <div>
              <span className="sp-products-eyebrow"><i /> THE STACKPRISMA COLLECTION</span>
              <h1>Better systems.<br /><em>Better business.</em></h1>
            </div>
            <div className="sp-products-hero-aside">
              <p>
                Purpose-built digital systems that help businesses organise
                their operations, serve customers and move work forward.
              </p>
              <a href="#systems" className="sp-products-scroll">
                EXPLORE THE SYSTEMS <ArrowDownRight size={16} />
              </a>
            </div>
          </div>

          <div className="sp-products-hero-foot">
            <span>05 PURPOSE-BUILT SYSTEMS</span>
            <span>BUILT FOR BUSINESS, WHEREVER YOU ARE.</span>
          </div>
        </div>
      </section>

      <section className="sp-products-intro">
        <div className="sp-products-container sp-products-intro-grid">
          <span className="sp-products-section-index">01 / FIND YOUR SYSTEM</span>
          <div>
            <h2>One clear place<br /><em>to get work done.</em></h2>
            <p>
              Start with a ready-made foundation. Explore each system, see what
              it can do and enquire about preparing it for the way your business works.
            </p>
          </div>
        </div>
      </section>

      <section className="sp-products-list-section" id="systems">
        <div className="sp-products-container">
          <div className="sp-products-list-heading">
            <div>
              <span className="sp-products-section-index">02 / THE COLLECTION</span>
              <h2>Explore the systems.</h2>
            </div>
            <span className="sp-products-list-count">01—05 <i /> FIVE SYSTEMS</span>
          </div>

          <div className="sp-products-list">
            {products.map((product) => {
              const Icon = product.icon

              return (
                <Link
                  href={`/products/${product.slug}`}
                  className="sp-product-row"
                  key={product.slug}
                  aria-label={`Explore ${product.name}`}
                >
                  <span className="sp-product-row-number">{product.number}</span>
                  <span className="sp-product-row-icon"><Icon size={21} strokeWidth={1.5} /></span>
                  <span className="sp-product-row-main">
                    <span className="sp-product-row-category">{product.category}</span>
                    <span className="sp-product-row-name">{product.name}<i>.</i></span>
                    <span className="sp-product-row-description">{product.description}</span>
                    <span className="sp-product-row-tags">
                      {product.capabilities.map((capability) => (
                        <span key={capability}>{capability}</span>
                      ))}
                    </span>
                  </span>
                  <span className="sp-product-row-action">
                    <span>EXPLORE SYSTEM</span>
                    <span className="sp-product-row-arrow"><ArrowUpRight size={19} /></span>
                  </span>
                </Link>
              )
            })}
          </div>
          <p className="sp-products-list-note">
            Each system is a one-time purchase, with setup guidance and
            customisation of existing features. Additional requirements can be scoped separately.
          </p>
        </div>
      </section>

      <section className="sp-products-global">
        <div className="sp-products-container sp-products-global-inner">
          <div>
            <span className="sp-products-section-index">BUILT FOR MORE THAN ONE MARKET</span>
            <h2>Good systems<br /><em>travel well.</em></h2>
          </div>
          <div className="sp-products-global-copy">
            <p>
              STACKPRISMA works with businesses looking for practical digital
              tools, wherever they operate. Tell us where your business is
              based and we’ll discuss the best setup for your market.
            </p>
            <Link href="/contact" className="sp-products-contact-link">
              TALK TO OUR TEAM <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="sp-products-final">
        <div className="sp-products-container sp-products-final-inner">
          <div>
            <span className="sp-products-eyebrow"><i /> HAVE A REQUIREMENT IN MIND?</span>
            <h2>Let's find your<br /><em>starting point.</em></h2>
            <p>Not sure which system fits? Tell us what you need to manage and we’ll help you identify a practical fit.</p>
          </div>
          <Link href="/contact" className="sp-products-final-button">
            Start an enquiry <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  )
}
