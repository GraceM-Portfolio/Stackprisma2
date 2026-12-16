import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Layers3,
  LayoutTemplate,
  FileText,
  ChartNoAxesCombined,
  Check,
} from 'lucide-react'

const products = [
  {
    number: '01',
    category: 'NOTION TEMPLATES',
    title: 'Systems for better work.',
    description:
      'Organise your projects, manage your workflow and bring structure to your everyday work.',
    icon: Layers3,
    type: 'notion',
    tags: ['Productivity', 'Organisation'],
  },
  {
    number: '02',
    category: 'BUSINESS TEMPLATES',
    title: 'Make business simpler.',
    description:
      'Practical business documents and systems designed to help you plan, manage and grow.',
    icon: FileText,
    type: 'business',
    tags: ['Business', 'Planning'],
  },
  {
    number: '03',
    category: 'WEBSITE TEMPLATES',
    title: 'A better digital presence.',
    description:
      'Thoughtfully designed website foundations for brands, creators and growing businesses.',
    icon: LayoutTemplate,
    type: 'website',
    tags: ['Web design', 'Digital'],
  },
]

const insights = [
  {
    number: '01',
    category: 'BUSINESS',
    title: 'Why better systems change the way you work',
    description:
      'A closer look at the value of structure, clarity and intentional business processes.',
    readTime: '5 MIN READ',
  },
  {
    number: '02',
    category: 'DIGITAL WORK',
    title: 'Building a more organised digital workspace',
    description:
      'Simple ways to bring your tools, projects and priorities into one considered system.',
    readTime: '4 MIN READ',
  },
  {
    number: '03',
    category: 'GROWTH',
    title: 'Creating room for your next stage of growth',
    description:
      'Why the right foundations make it easier to move from ideas to meaningful progress.',
    readTime: '6 MIN READ',
  },
]

function ProductPreview({ type }: { type: string }) {
  if (type === 'notion') {
    return (
      <div className="product-preview product-preview-notion">
        <div className="preview-window">
          <div className="preview-window-bar">
            <span />
            <span />
            <span />
            <small>WORKSPACE / DASHBOARD</small>
          </div>

          <div className="notion-layout">
            <aside className="notion-sidebar">
              <div className="notion-brand">S.</div>
              <div className="notion-side-line active" />
              <div className="notion-side-line" />
              <div className="notion-side-line" />
              <div className="notion-side-line short" />
            </aside>

            <div className="notion-content">
              <div className="notion-eyebrow">YOUR WORKSPACE</div>
              <div className="notion-heading">Good morning.</div>
              <div className="notion-subheading">
                Everything in its right place.
              </div>

              <div className="notion-stats">
                <div>
                  <small>PROJECTS</small>
                  <strong>08</strong>
                </div>
                <div>
                  <small>TASKS</small>
                  <strong>24</strong>
                </div>
              </div>

              <div className="notion-task-heading">Your priorities</div>
              <div className="notion-task">
                <i />
                <span>Review weekly objectives</span>
                <b>Today</b>
              </div>
              <div className="notion-task">
                <i />
                <span>Update project tracker</span>
                <b>Tomorrow</b>
              </div>
              <div className="notion-task">
                <i />
                <span>Plan next milestones</span>
                <b>Friday</b>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'business') {
    return (
      <div className="product-preview product-preview-business">
        <div className="business-sheet">
          <div className="sheet-top">
            <span>BUSINESS OVERVIEW</span>
            <span>2026</span>
          </div>

          <div className="sheet-title">Financial tracker</div>
          <div className="sheet-subtitle">
            A clearer view of your numbers.
          </div>

          <div className="sheet-metrics">
            <div>
              <small>TOTAL REVENUE</small>
              <strong>$8,450</strong>
              <em>+12.8%</em>
            </div>
            <div>
              <small>EXPENSES</small>
              <strong>$2,180</strong>
              <em>THIS MONTH</em>
            </div>
          </div>

          <div className="sheet-chart">
            <div className="sheet-chart-label">
              <span>MONTHLY PERFORMANCE</span>
              <span>JAN — JUN</span>
            </div>
            <div className="sheet-bars">
              {[38, 55, 43, 72, 61, 88, 68, 96, 74, 85, 63, 100].map(
                (height, index) => (
                  <span
                    key={index}
                    style={{ height: `${height}%` }}
                    className={index === 11 ? 'highlight' : ''}
                  />
                ),
              )}
            </div>
          </div>

          <div className="sheet-footer">
            <span>INCOME</span>
            <span>EXPENSES</span>
            <span>PROFIT</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="product-preview product-preview-website">
      <div className="website-browser">
        <div className="website-browser-bar">
          <div className="browser-dots">
            <i />
            <i />
            <i />
          </div>
          <div className="browser-address">yourbrand.com</div>
        </div>

        <div className="website-page">
          <div className="website-nav">
            <strong>STUDIO.</strong>
            <span>ABOUT</span>
            <span>WORK</span>
            <span>CONTACT</span>
          </div>

          <div className="website-hero">
            <div className="website-small-label">DESIGNED WITH INTENTION</div>
            <div className="website-large-heading">
              Make your
              <br />
              mark<span>.</span>
            </div>
            <div className="website-description">
              A digital presence
              <br />
              that feels like you.
            </div>
            <div className="website-link">
              EXPLORE THE STUDIO <ArrowUpRight size={11} />
            </div>
          </div>

          <div className="website-bottom">
            <span>CREATIVE DIRECTION</span>
            <span>01 / 03</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionLabel({
  number,
  children,
}: {
  number: string
  children: React.ReactNode
}) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  )
}

export default function HomePage() {
  return (
    <main className="home-page">
      {/* HERO */}
      <section className="home-hero">
        <div className="hero-grid-pattern" />

        <div className="container hero-content">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              DIGITAL PRODUCTS & BUSINESS SYSTEMS
            </div>

            <h1>
              Build.
              <br />
              Organise.
              <br />
              <span>Grow.</span>
            </h1>

            <p className="hero-description">
              Thoughtful digital tools and practical systems for people
              building something meaningful.
            </p>

            <div className="hero-actions">
              <Link href="/products" className="button button-lime">
                Explore products <ArrowUpRight size={17} />
              </Link>

              <Link href="/about" className="hero-secondary-link">
                Discover STACKPRISMA <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="hero-visual" aria-label="Digital workspace preview">
            <div className="hero-visual-top">
              <span>THE STACKPRISMA APPROACH</span>
              <span>01 — 03</span>
            </div>

            <div className="hero-dashboard">
              <div className="hero-dashboard-header">
                <div>
                  <span className="dashboard-overline">YOUR NEXT CHAPTER</span>
                  <h2>Make space for progress.</h2>
                </div>
                <div className="dashboard-symbol">
                  <ChartNoAxesCombined size={22} />
                </div>
              </div>

              <div className="dashboard-progress">
                <div className="dashboard-progress-top">
                  <span>BUILDING BETTER SYSTEMS</span>
                  <strong>78%</strong>
                </div>
                <div className="dashboard-progress-track">
                  <span />
                </div>
              </div>

              <div className="dashboard-cards">
                <div className="dashboard-card dashboard-card-dark">
                  <span>01 / STRUCTURE</span>
                  <Layers3 size={20} />
                  <strong>Bring order<br />to your ideas.</strong>
                  <small>CREATE CLARITY</small>
                </div>

                <div className="dashboard-card dashboard-card-light">
                  <span>02 / EXECUTION</span>
                  <LayoutTemplate size={20} />
                  <strong>Turn plans<br />into progress.</strong>
                  <small>MAKE IT HAPPEN</small>
                </div>
              </div>

              <div className="dashboard-bottom">
                <span>DESIGNED FOR INTENTIONAL GROWTH</span>
                <span><Check size={13} /> BUILT TO BE USEFUL</span>
              </div>
            </div>

            <div className="hero-floating-note">
              <span className="floating-note-icon">
                <Check size={15} />
              </span>
              <div>
                <strong>Less friction.</strong>
                <small>More room to grow.</small>
              </div>
            </div>
          </div>

          <div className="hero-bottom">
            <span>INDEPENDENT DIGITAL PRODUCT STUDIO</span>
            <a href="#introduction" aria-label="Scroll to introduction">
              SCROLL TO EXPLORE <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="home-intro" id="introduction">
        <div className="container intro-grid">
          <SectionLabel number="01">A BETTER WAY FORWARD</SectionLabel>

          <div className="intro-content">
            <h2>
              Good ideas need
              <br />
              <span>good foundations.</span>
            </h2>

            <div className="intro-bottom">
              <p>
                The right tools can change how you think, work and build.
                STACKPRISMA brings together considered digital products,
                practical resources and ideas designed to make progress feel
                more intentional.
              </p>

              <Link href="/about" className="text-link">
                More about us <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="home-products">
        <div className="container">
          <div className="section-topline">
            <SectionLabel number="02">THE PRODUCT COLLECTION</SectionLabel>
            <span className="section-aside">TOOLS FOR WHAT YOU'RE BUILDING</span>
          </div>

          <div className="products-heading-row">
            <h2>
              Useful by design.
              <br />
              <span>Made for progress.</span>
            </h2>

            <p>
              Digital resources that help you spend less time figuring things
              out and more time moving forward.
            </p>
          </div>

          <div className="home-product-grid">
            {products.map((product) => {
              const Icon = product.icon

              return (
                <article className="home-product-card" key={product.number}>
                  <div className="home-product-card-top">
                    <span>{product.number} / 03</span>
                    <Icon size={19} strokeWidth={1.5} />
                  </div>

                  <ProductPreview type={product.type} />

                  <div className="home-product-info">
                    <div className="product-category">{product.category}</div>
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>

                    <div className="product-tags">
                      {product.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <Link href="/products" className="product-card-link">
                      Explore collection <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="products-bottom">
            <span>MORE TOOLS. MORE POSSIBILITIES.</span>
            <Link href="/products" className="text-link">
              View all products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="home-purpose">
        <div className="container purpose-grid">
          <div className="purpose-visual">
            <div className="purpose-visual-inner">
              <div className="purpose-mark">S.</div>
              <div className="purpose-visual-text">
                <span>THINK CLEARER.</span>
                <span>WORK SMARTER.</span>
                <span>BUILD BETTER.</span>
              </div>
              <div className="purpose-visual-footer">
                <span>STACKPRISMA</span>
                <span>EST. 2026</span>
              </div>
            </div>
            <div className="purpose-side-note">A DIFFERENT KIND OF TOOLKIT</div>
          </div>

          <div className="purpose-copy">
            <SectionLabel number="03">WHY STACKPRISMA</SectionLabel>

            <h2>
              Not more noise.
              <br />
              <span>More clarity.</span>
            </h2>

            <p>
              We believe useful design should do more than look good. It
              should solve problems, simplify decisions and make the work
              behind your ambitions easier.
            </p>

            <div className="purpose-points">
              <div>
                <span>01</span>
                <div>
                  <strong>Considered design</strong>
                  <small>Every detail has a reason to be there.</small>
                </div>
              </div>

              <div>
                <span>02</span>
                <div>
                  <strong>Practical thinking</strong>
                  <small>Tools built around real everyday needs.</small>
                </div>
              </div>

              <div>
                <span>03</span>
                <div>
                  <strong>Room to grow</strong>
                  <small>Foundations that can grow with you.</small>
                </div>
              </div>
            </div>

            <Link href="/about" className="button button-dark">
              Our approach <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="home-insights">
        <div className="container">
          <div className="section-topline">
            <SectionLabel number="04">THE INSIGHTS JOURNAL</SectionLabel>
            <span className="section-aside">IDEAS WORTH THINKING ABOUT</span>
          </div>

          <div className="insights-heading-row">
            <h2>
              Ideas into
              <br />
              <span>perspective.</span>
            </h2>

            <p>
              Notes, perspectives and practical thinking on business,
              organisation and building in the digital world.
            </p>
          </div>

          <div className="home-articles-grid">
            {insights.map((article) => (
              <article className="home-article-card" key={article.number}>
                <div className="article-visual">
                  <div className="article-visual-number">
                    {article.number}
                  </div>
                  <div className="article-visual-word">
                    {article.category === 'BUSINESS'
                      ? 'STRUCTURE'
                      : article.category === 'DIGITAL WORK'
                        ? 'FOCUS'
                        : 'GROWTH'}
                    <span>.</span>
                  </div>
                  <div className="article-visual-bottom">
                    <span>STACKPRISMA JOURNAL</span>
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <div className="article-meta">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>

                <h3>{article.title}</h3>
                <p>{article.description}</p>

                <Link href="/insights" className="article-read-link">
                  Explore insights <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>

          <div className="insights-bottom">
            <span>THOUGHTFUL IDEAS. PRACTICAL PERSPECTIVES.</span>
            <Link href="/insights" className="text-link">
              Visit the journal <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <div className="container cta-inner">
          <div className="cta-eyebrow">
            <span />
            START WITH A BETTER FOUNDATION
          </div>

          <h2>
            Your next move
            <br />
            starts <span>here.</span>
          </h2>

          <p>
            Find the tools, systems and ideas to help you build with more
            clarity and intention.
          </p>

          <div className="cta-actions">
            <Link href="/products" className="button button-lime">
              Explore the collection <ArrowUpRight size={17} />
            </Link>
            <Link href="/contact" className="cta-contact-link">
              Have a project in mind? Get in touch <ArrowRight size={15} />
            </Link>
          </div>

          <div className="cta-decoration">S.</div>
        </div>
      </section>
    </main>
  )
                    }
