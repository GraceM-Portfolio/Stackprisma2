
import type { Metadata } from 'next'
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

const products = [
  {
    number: '01',
    slug: 'companypro',
    name: 'CompanyPro',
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

export const metadata: Metadata = {
  title: 'Business Systems',
  description:
    'Explore STACKPRISMA business management systems for company administration, inventory, billing, project delivery and procurement.',
}

export default function ProductsPage() {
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
              improve. Each enquiry gives us an opportunity to understand
              your requirements and discuss the right setup.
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
                  aria-label={`Explore ${product.name}`}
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
            Each system starts with an established scope of functionality.
            Configuration and setup can be discussed as part of your
            project. Requirements beyond the existing system are scoped
            and quoted separately.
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
              Tell us where your business operates and what you need
              your system to do. We can then discuss the appropriate
              configuration and any market-specific requirements.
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
