
'use client'

import Link from 'next/link'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Boxes,
  Receipt,
  FolderKanban,
  Truck,
} from 'lucide-react'
import { useLocale } from '@/components/providers/LocaleProvider'

const products = [
  {
    number: '01',
    slug: 'companypro',
    name: 'CompanyPro',
    price: 269,
    category: 'CLIENT, EMPLOYEE & COMPANY MANAGEMENT',
    description:
      'Bring customer relationships, employee records and everyday company administration into one organised system. Manage the people, information and responsibilities behind your business.',
    capabilities: [
      'Client management',
      'Employee records',
      'Company administration',
    ],
    icon: Building2,
  },
  {
    number: '02',
    slug: 'stockpilot',
    name: 'StockPilot',
    price: 349,
    category: 'INVENTORY, PURCHASING & PROFIT MANAGEMENT',
    description:
      'Manage products, stock movements, suppliers and purchasing activity. Get a clearer view of inventory levels, product costs and stock performance.',
    capabilities: [
      'Inventory tracking',
      'Purchase management',
      'Profit analysis',
    ],
    icon: Boxes,
  },
  {
    number: '03',
    slug: 'billflow',
    name: 'BillFlow',
    price: 219,
    category: 'BILLING, INVOICING & FINANCIAL MANAGEMENT',
    description:
      'Organise quotes, invoices, payments, expenses and business bills. Keep track of financial activity and outstanding balances in one place.',
    capabilities: [
      'Quotes & invoices',
      'Payment tracking',
      'Expense management',
    ],
    icon: Receipt,
  },
  {
    number: '04',
    slug: 'projectdesk',
    name: 'ProjectDesk',
    price: 299,
    category: 'PROJECT, TEAM & CLIENT DELIVERY MANAGEMENT',
    description:
      'Coordinate projects, tasks, deadlines, team responsibilities and client deliverables. Keep work organised from initial planning through to final handover.',
    capabilities: [
      'Project tracking',
      'Team coordination',
      'Client delivery',
    ],
    icon: FolderKanban,
  },
  {
    number: '05',
    slug: 'procurepro',
    name: 'ProcurePro',
    price: 299,
    category: 'PROCUREMENT & SUPPLIER MANAGEMENT',
    description:
      'Bring purchase requests, supplier information, approvals and purchase orders into a structured workflow. Improve visibility over purchasing decisions and business spending.',
    capabilities: [
      'Supplier management',
      'Purchase approvals',
      'Order tracking',
    ],
    icon: Truck,
  },
]

const regionalPrices: Record<string, Record<number, number>> = {
  KES: { 219: 28500, 269: 34900, 299: 38900, 349: 45500 },
  NGN: { 219: 305000, 269: 379000, 299: 419000, 349: 489000 },
  ZAR: { 219: 3899, 269: 4799, 299: 5299, 349: 6199 },
  GHS: { 219: 2699, 269: 3199, 299: 3599, 349: 4199 },
  UGX: { 219: 929000, 269: 1129000, 299: 1259000, 349: 1469000 },
  TZS: { 219: 599000, 269: 729000, 299: 819000, 349: 949000 },
  GBP: { 219: 179, 269: 219, 299: 239, 349: 279 },
  EUR: { 219: 209, 269: 249, 299: 279, 349: 329 },
  CAD: { 219: 319, 269: 389, 299: 439, 349: 509 },
  AUD: { 219: 349, 269: 419, 299: 469, 349: 549 },
  AED: { 219: 799, 269: 999, 299: 1099, 349: 1299 },
  SGD: { 219: 289, 269: 359, 299: 399, 349: 459 },
}

export const metadata = {
  title: 'Business Systems',
  description:
    'Explore STACKPRISMA business management systems for company administration, inventory, billing, project delivery and procurement.',
}

function formatPrice(price: number, currency: string) {
  const regionalPrice = regionalPrices[currency]?.[price]

  if (regionalPrice !== undefined) {
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(regionalPrice)
  }

  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
}

export default function ProductsPage() {
  const { currency } = useLocale()

  return (
    <main className="sp-products-page">
      <section className="sp-products-hero">
        <div className="sp-products-container">
          <div className="sp-products-breadcrumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <span>SYSTEMS</span>
          </div>

          <div className="sp-products-hero-grid">
            <div>
              <span className="sp-products-eyebrow">
                <i /> THE STACKPRISMA COLLECTION
              </span>
              <h1>
                Better systems.
                <br />
                <em>Better business.</em>
              </h1>
            </div>

            <div className="sp-products-hero-aside">
              <p>
                Practical business management systems designed to bring
                structure to everyday operations, organise important
                information and help businesses work more effectively.
              </p>
              <a href="#systems" className="sp-products-scroll">
                EXPLORE THE SYSTEMS <ArrowDownRight size={16} />
              </a>
            </div>
          </div>

          <div className="sp-products-hero-foot">
            <span>05 BUSINESS MANAGEMENT SYSTEMS</span>
            <span>BUILT FOR BUSINESS, WHEREVER YOU ARE.</span>
          </div>
        </div>
      </section>

      <section className="sp-products-intro">
        <div className="sp-products-container sp-products-intro-grid">
          <span className="sp-products-section-index">
            01 / FIND YOUR SYSTEM
          </span>

          <div>
            <h2>
              One clear place
              <br />
              <em>to get work done.</em>
            </h2>
            <p>
              Different parts of a business need different tools. Explore
              our systems to identify the areas you want to organise and
              improve. Each system has a standard one-time price that
              includes setup and basic customisation.
            </p>
          </div>
        </div>
      </section>

      <section className="sp-products-list-section" id="systems">
        <div className="sp-products-container">
          <div className="sp-products-list-heading">
            <div>
              <span className="sp-products-section-index">
                02 / THE COLLECTION
              </span>
              <h2>Explore the systems.</h2>
            </div>
            <span className="sp-products-list-count">
              01—05 <i /> FIVE SYSTEMS
            </span>
          </div>

          <div className="sp-products-list">
            {products.map((product) => {
              const Icon = product.icon

              return (
                <Link
                  href={`/products/${product.slug}`}
                  className="sp-product-row"
                  key={product.slug}
                  aria-label={`Explore ${product.name}, standard price ${formatPrice(product.price, currency)}`}
                >
                  <span className="sp-product-row-number">
                    {product.number}
                  </span>

                  <span className="sp-product-row-icon">
                    <Icon size={21} strokeWidth={1.5} />
                  </span>

                  <span className="sp-product-row-main">
                    <span className="sp-product-row-category">
                      {product.category}
                    </span>

                    <span className="sp-product-row-name">
                      {product.name}
                      <i>.</i>
                    </span>

                    <span className="sp-product-row-description">
                      {product.description}
                    </span>

                    <span className="sp-product-row-description">
                      <strong>
                        Standard one-time price: {formatPrice(product.price, currency)}
                      </strong>
                    </span>

                    <span className="sp-product-row-tags">
                      {product.capabilities.map((capability) => (
                        <span key={capability}>{capability}</span>
                      ))}
                    </span>
                  </span>

                  <span className="sp-product-row-action">
                    <span>EXPLORE SYSTEM</span>
                    <span className="sp-product-row-arrow">
                      <ArrowUpRight size={19} />
                    </span>
                  </span>
                </Link>
              )
            })}
          </div>

          <p className="sp-products-list-note">
            Standard pricing includes the agreed system, initial setup
            and basic customisation of existing features. Additional
            modules, substantial workflow changes and requirements
            outside the standard package are scoped and quoted separately.
          </p>
        </div>
      </section>

      <section className="sp-products-global">
        <div className="sp-products-container sp-products-global-inner">
          <div>
            <span className="sp-products-section-index">
              BUILT FOR MORE THAN ONE MARKET
            </span>
            <h2>
              Good systems
              <br />
              <em>travel well.</em>
            </h2>
          </div>

          <div className="sp-products-global-copy">
            <p>
              STACKPRISMA works with businesses in different markets.
              Your displayed price reflects the selected regional
              currency where regional pricing is available. Tell us
              where your business operates and whether you have any
              additional market-specific requirements.
            </p>

            <Link
              href="/contact"
              className="sp-products-contact-link"
            >
              TALK TO OUR TEAM <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="sp-products-final">
        <div className="sp-products-container sp-products-final-inner">
          <div>
            <span className="sp-products-eyebrow">
              <i /> HAVE A REQUIREMENT IN MIND?
            </span>
            <h2>
              Let's find your
              <br />
              <em>starting point.</em>
            </h2>
            <p>
              Not sure which system fits? Tell us what your business
              needs to manage and we'll help you identify a practical
              starting point.
            </p>
          </div>

          <Link
            href="/contact"
            className="sp-products-final-button"
          >
            Start Your Project Today <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  )
}
