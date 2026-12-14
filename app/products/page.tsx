
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  LayoutDashboard,
  BriefcaseBusiness,
  Monitor,
  CalendarDays,
  Share2,
  Wallet,
  Layers3,
} from 'lucide-react'

const categories = [
  {
    number: '01',
    name: 'Notion Templates',
    description:
      'Organise your work, manage projects and bring your personal or professional life into one considered workspace.',
    icon: LayoutDashboard,
    examples: ['Personal dashboards', 'Project management', 'Content planners'],
    id: 'notion',
  },
  {
    number: '02',
    name: 'Business Templates',
    description:
      'Practical business documents and resources that help you plan, manage and operate with greater clarity.',
    icon: BriefcaseBusiness,
    examples: ['Business proposals', 'Client onboarding', 'Business planners'],
    id: 'business',
  },
  {
    number: '03',
    name: 'Website Templates',
    description:
      'A considered digital foundation for businesses, creators and professionals establishing their online presence.',
    icon: Monitor,
    examples: ['Business websites', 'Portfolio websites', 'Landing pages'],
    id: 'website',
  },
  {
    number: '04',
    name: 'Planners & Trackers',
    description:
      'Simple, structured tools for managing your time, habits, goals and everyday priorities.',
    icon: CalendarDays,
    examples: ['Daily planners', 'Habit trackers', 'Goal planners'],
    id: 'planners',
  },
  {
    number: '05',
    name: 'Social Media Templates',
    description:
      'Consistent, thoughtfully designed content templates to help brands communicate with intention.',
    icon: Share2,
    examples: ['Instagram content', 'Carousel layouts', 'Brand content kits'],
    id: 'social',
  },
  {
    number: '06',
    name: 'Budget & Finance Trackers',
    description:
      'Understand your money, monitor spending and keep your financial plans organised.',
    icon: Wallet,
    examples: ['Monthly budgets', 'Expense trackers', 'Savings planners'],
    id: 'finance',
  },
]

function Preview({ type }: { type: string }) {
  if (type === 'notion') {
    return (
      <div className="catalog-preview notion-catalog">
        <div className="catalog-window">
          <div className="catalog-window-bar">
            <span />
            <span />
            <span />
            <small>WORKSPACE / HOME</small>
          </div>
          <div className="catalog-notion-layout">
            <div className="catalog-sidebar">
              <strong>YOUR HQ</strong>
              <span className="selected">Overview</span>
              <span>Projects</span>
              <span>Tasks</span>
              <span>Resources</span>
            </div>
            <div className="catalog-notion-main">
              <span className="catalog-kicker">YOUR PERSONAL WORKSPACE</span>
              <h3>Welcome back.</h3>
              <p>Everything you need, in one place.</p>
              <div className="catalog-notion-cards">
                <div><span>01</span><strong>Projects</strong></div>
                <div><span>02</span><strong>Goals</strong></div>
                <div><span>03</span><strong>Tasks</strong></div>
              </div>
              <div className="catalog-notion-line" />
              <div className="catalog-notion-line short" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'business') {
    return (
      <div className="catalog-preview business-catalog">
        <div className="catalog-document">
          <div className="catalog-doc-top">
            <span>BUSINESS / OPERATIONS</span>
            <span>SP.01</span>
          </div>
          <h3>Business<br />essentials.</h3>
          <p>A practical collection for running your business.</p>
          <div className="catalog-doc-list">
            <div><span>01</span> Business overview <Check size={12} /></div>
            <div><span>02</span> Client information <Check size={12} /></div>
            <div><span>03</span> Project planning <Check size={12} /></div>
            <div><span>04</span> Financial overview <Check size={12} /></div>
          </div>
          <div className="catalog-doc-footer">STACKPRISMA / BUSINESS TOOLKIT</div>
        </div>
      </div>
    )
  }

  if (type === 'website') {
    return (
      <div className="catalog-preview website-catalog">
        <div className="catalog-website">
          <div className="catalog-browser-bar">
            <span /><span /><span />
            <small>yourbrand.com</small>
          </div>
          <div className="catalog-website-page">
            <div className="catalog-website-nav">
              <strong>STUDIO.</strong>
              <span>ABOUT&nbsp;&nbsp;&nbsp; WORK&nbsp;&nbsp;&nbsp; CONTACT</span>
            </div>
            <div className="catalog-website-hero">
              <span>INDEPENDENT CREATIVE STUDIO</span>
              <h3>Make your<br />presence matter.</h3>
              <div>EXPLORE THE STUDIO ↗</div>
            </div>
            <div className="catalog-website-footer">DESIGNED WITH INTENTION.</div>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'planners') {
    return (
      <div className="catalog-preview planner-catalog">
        <div className="catalog-planner">
          <div className="planner-top">
            <span>THE DAILY EDIT</span>
            <span>01 — 2026</span>
          </div>
          <h3>Make today<br />count.</h3>
          <p>A little more intention. A little less noise.</p>
          <div className="planner-columns">
            <div>
              <strong>TOP PRIORITIES</strong>
              <span>01 __________________</span>
              <span>02 __________________</span>
              <span>03 __________________</span>
            </div>
            <div>
              <strong>DAILY FOCUS</strong>
              <span>□ Morning</span>
              <span>□ Afternoon</span>
              <span>□ Evening</span>
            </div>
          </div>
          <div className="planner-bottom">PLAN / PRIORITISE / PROGRESS</div>
        </div>
      </div>
    )
  }

  if (type === 'social') {
    return (
      <div className="catalog-preview social-catalog">
        <div className="social-board">
          <div className="social-tile social-tile-one">
            <span>YOUR BRAND</span>
            <strong>Make<br />an impact.</strong>
            <small>01 / BRAND MESSAGE</small>
          </div>
          <div className="social-tile social-tile-two">
            <span>THE CONTENT EDIT</span>
            <strong>Ideas worth<br />sharing.</strong>
            <small>02 / CONTENT</small>
          </div>
          <div className="social-tile social-tile-three">
            <span>BUILD WITH INTENTION</span>
            <strong>03</strong>
            <small>YOUR NEXT CHAPTER</small>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="catalog-preview finance-catalog">
      <div className="finance-sheet">
        <div className="finance-sheet-top">
          <span>PERSONAL FINANCE</span>
          <span>MONTHLY OVERVIEW</span>
        </div>
        <h3>Know where<br />it goes.</h3>
        <div className="finance-total">
          <span>MONTHLY BUDGET</span>
          <strong>$2,400.00</strong>
        </div>
        <div className="finance-bars">
          <div><span>Housing</span><i><b style={{ width: '80%' }} /></i></div>
          <div><span>Living</span><i><b style={{ width: '55%' }} /></i></div>
          <div><span>Savings</span><i><b style={{ width: '68%' }} /></i></div>
          <div><span>Other</span><i><b style={{ width: '32%' }} /></i></div>
        </div>
        <div className="finance-sheet-bottom">PLAN YOUR MONEY WITH PURPOSE.</div>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <>
      <section className="products-hero">
        <div className="container">
          <div className="products-breadcrumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <span>PRODUCTS</span>
          </div>

          <div className="products-hero-content">
            <div>
              <span className="section-label">THE STACKPRISMA COLLECTION</span>
              <h1>
                Digital tools.
                <br />
                <span>Better ways forward.</span>
              </h1>
            </div>
            <div className="products-hero-aside">
              <p>
                Thoughtfully developed digital resources for organising your
                work, managing your ideas and building with greater clarity.
              </p>
              <a href="#collection" className="products-scroll-link">
                EXPLORE THE COLLECTION <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <div className="products-hero-bottom">
            <span>06 PRODUCT FAMILIES</span>
            <span>MADE TO BE USEFUL. DESIGNED TO LAST.</span>
          </div>
        </div>
      </section>

      <section className="products-introduction">
        <div className="container products-intro-grid">
          <span className="section-label">01 / FIND YOUR STARTING POINT</span>
          <div>
            <h2>
              The right tool can
              <br />
              <span>change the way you work.</span>
            </h2>
            <p>
              Explore our collection of digital templates and resources.
              Choose a starting point, tell us what you need, and we'll work
              with you to shape the right solution.
            </p>
          </div>
        </div>
      </section>

      <section className="product-catalog" id="collection">
        <div className="container">
          <div className="catalog-heading">
            <div>
              <span className="section-label">02 / THE COLLECTION</span>
              <h2>Explore the categories.</h2>
            </div>
            <span className="catalog-count">01 — 06 / SIX CATEGORIES</span>
          </div>

          <div className="catalog-grid">
            {categories.map((category) => {
              const Icon = category.icon

              return (
                <article
                  className="catalog-card"
                  id={category.id}
                  key={category.id}
                >
                  <div className="catalog-card-visual">
                    <Preview type={category.id} />
                    <span className="catalog-card-number">{category.number}</span>
                    <span className="catalog-card-icon">
                      <Icon size={17} strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="catalog-card-info">
                    <span className="catalog-card-label">
                      DIGITAL PRODUCT FAMILY
                    </span>
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>

                    <div className="catalog-examples">
                      {category.examples.map((example) => (
                        <span key={example}>{example}</span>
                      ))}
                    </div>

                    <Link
                      href={`/contact?product=${category.id}`}
                      className="catalog-inquiry-link"
                    >
                      ENQUIRE ABOUT THIS CATEGORY
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="products-process">
        <div className="container">
          <div className="process-heading">
            <span className="section-label">03 / HOW IT WORKS</span>
            <h2>
              From your idea
              <br />
              <span>to a useful tool.</span>
            </h2>
            <p>
              We keep the process straightforward. You tell us what you need,
              we establish the scope, and the work begins once everything is
              agreed.
            </p>
          </div>

          <div className="process-steps">
            <div>
              <span>01</span>
              <h3>Choose</h3>
              <p>Explore the collection and select the product category that fits your needs.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Enquire</h3>
              <p>Tell us about your requirements, goals and the way you plan to use it.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Review</h3>
              <p>We assess your request and send you a quote with the proposed scope.</p>
            </div>
            <div>
              <span>04</span>
              <h3>Create</h3>
              <p>Once the quote is approved and payment is made, we develop your product.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="products-final-cta">
        <div className="container products-final-inner">
          <div>
            <span className="section-label">HAVE SOMETHING SPECIFIC IN MIND?</span>
            <h2>
              Let's make it
              <br />
              <span>work for you.</span>
            </h2>
            <p>
              Not sure which category fits? Share your idea and we'll help
              identify a practical starting point.
            </p>
          </div>
          <div className="products-final-action">
            <Link href="/contact" className="button button-primary">
              Start an Inquiry <ArrowUpRight size={16} />
            </Link>
            <Link href="/about" className="products-about-link">
              Learn about our approach <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
