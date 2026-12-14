
import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Layers3,
  LayoutTemplate,
  FileText,
  ChartNoAxesCombined,
  MoveUpRight,
} from 'lucide-react'

const products = [
  {
    number: '01',
    category: 'Notion Templates',
    title: 'The Personal HQ',
    description: 'A central space to organise your goals, projects, routines and everyday life.',
    tag: 'PERSONAL PRODUCTIVITY',
    type: 'notion',
    href: '/products',
  },
  {
    number: '02',
    category: 'Business Templates',
    title: 'The Business Toolkit',
    description: 'Practical documents and resources to bring more structure to your business.',
    tag: 'BUSINESS OPERATIONS',
    type: 'business',
    href: '/products',
  },
  {
    number: '03',
    category: 'Website Templates',
    title: 'The Digital Presence',
    description: 'A considered website foundation for brands ready to establish their presence.',
    tag: 'WEB DESIGN',
    type: 'website',
    href: '/products',
  },
]

const articles = [
  {
    category: 'PRODUCTIVITY',
    date: '01 / INSIGHTS',
    title: 'Why a better system starts with knowing what is not working.',
    description:
      'Before adding another tool to your workflow, take a closer look at the way you already work.',
    slug: 'why-a-better-system-starts-with-knowing-what-is-not-working',
  },
  {
    category: 'BUSINESS',
    date: '02 / INSIGHTS',
    title: 'Building a business that does not depend on memory.',
    description:
      'Simple documentation and repeatable processes can make everyday business operations easier.',
    slug: 'building-a-business-that-does-not-depend-on-memory',
  },
  {
    category: 'DIGITAL WORK',
    date: '03 / INSIGHTS',
    title: 'Your digital workspace should work as hard as you do.',
    description:
      'A practical look at creating a digital environment that supports focus and better decisions.',
    slug: 'your-digital-workspace-should-work-as-hard-as-you-do',
  },
]

function ProductPreview({ type }: { type: string }) {
  if (type === 'notion') {
    return (
      <div className="product-visual notion-visual">
        <div className="mock-window">
          <div className="mock-topbar">
            <span />
            <span />
            <span />
          </div>
          <div className="notion-layout">
            <div className="notion-sidebar">
              <div className="mock-sidebar-line active" />
              <div className="mock-sidebar-line" />
              <div className="mock-sidebar-line" />
              <div className="mock-sidebar-line short" />
            </div>
            <div className="notion-content">
              <span className="mock-eyebrow">YOUR WORKSPACE</span>
              <div className="mock-title-line" />
              <div className="mock-title-line small" />
              <div className="notion-cards">
                <div className="notion-card lime-card">
                  <span>01</span>
                  <strong>Goals</strong>
                </div>
                <div className="notion-card">
                  <span>02</span>
                  <strong>Projects</strong>
                </div>
                <div className="notion-card">
                  <span>03</span>
                  <strong>Tasks</strong>
                </div>
              </div>
              <div className="mock-table">
                <div />
                <div />
                <div />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'business') {
    return (
      <div className="product-visual business-visual">
        <div className="business-sheet">
          <div className="sheet-top">
            <span>BUSINESS OVERVIEW</span>
            <span>2026</span>
          </div>
          <h3>Know your numbers.</h3>
          <p>Monthly performance overview</p>
          <div className="business-stats">
            <div>
              <span>REVENUE</span>
              <strong>$8,450</strong>
              <small>+12.8%</small>
            </div>
            <div>
              <span>EXPENSES</span>
              <strong>$2,180</strong>
              <small>Monthly</small>
            </div>
          </div>
          <div className="business-chart">
            {[38, 58, 44, 75, 55, 88, 68, 100, 72, 90, 62, 82].map(
              (height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ),
            )}
          </div>
          <div className="sheet-footer">
            <span>FINANCIAL TRACKER</span>
            <span>STACKPRISMA</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="product-visual website-visual">
      <div className="website-browser">
        <div className="website-browser-bar">
          <span />
          <span />
          <span />
          <small>yourbrand.com</small>
        </div>
        <div className="website-mock">
          <div className="website-mock-nav">
            <strong>STUDIO.</strong>
            <span>MENU +</span>
          </div>
          <div className="website-mock-copy">
            <span>INDEPENDENT CREATIVE STUDIO</span>
            <h3>Make room for something remarkable.</h3>
            <div className="website-mock-link">DISCOVER MORE ↗</div>
          </div>
          <div className="website-mock-bottom">
            <span>DESIGN WITH INTENTION.</span>
            <span>EST. 2026</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-grid-pattern" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <span className="lime-dot" />
              DIGITAL PRODUCTS & PRACTICAL INSIGHTS
            </span>

            <h1>
              Build.
              <br />
              Organise.
              <br />
              <span>Grow.</span>
            </h1>

            <p>
              Thoughtful digital tools and practical resources for people
              building something meaningful.
            </p>

            <div className="hero-actions">
              <Link href="/products" className="button button-primary">
                Explore Products <ArrowUpRight size={15} />
              </Link>
              <Link href="/insights" className="hero-text-link">
                Read Insights <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="hero-visual" aria-label="Digital workspace preview">
            <div className="hero-visual-label">A CLEARER WAY TO WORK</div>
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />

            <div className="hero-dashboard">
              <div className="hero-dashboard-top">
                <div className="hero-dashboard-brand">
                  <span className="dashboard-mark">S</span>
                  <span>YOUR WORKSPACE</span>
                </div>
                <span className="dashboard-status">OVERVIEW / 01</span>
              </div>

              <div className="hero-dashboard-body">
                <div className="dashboard-welcome">
                  <span>MONDAY, 15 DECEMBER</span>
                  <h2>Make space<br />for better work.</h2>
                  <p>Everything in its place. Progress in motion.</p>
                </div>

                <div className="dashboard-progress">
                  <div className="progress-heading">
                    <span>YOUR PROGRESS</span>
                    <strong>72%</strong>
                  </div>
                  <div className="progress-track">
                    <span />
                  </div>
                  <div className="progress-meta">
                    <span>Weekly objectives</span>
                    <span>5 OF 7 COMPLETE</span>
                  </div>
                </div>

                <div className="dashboard-bottom">
                  <div className="dashboard-widget">
                    <span>ACTIVE PROJECTS</span>
                    <strong>04</strong>
                    <small>Across your workspace</small>
                  </div>
                  <div className="dashboard-widget lime-widget">
                    <span>FOCUS FOR TODAY</span>
                    <strong>01</strong>
                    <small>Prioritise what matters</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-floating-note">
              <span className="floating-note-icon">
                <Layers3 size={17} />
              </span>
              <div>
                <strong>Less scattered.</strong>
                <span>More intentional.</span>
              </div>
            </div>

            <div className="hero-visual-index">SP / 001</div>
          </div>
        </div>

        <div className="container hero-bottom">
          <span>DESIGNED FOR BETTER WORK</span>
          <span>SCROLL TO EXPLORE <ArrowDown size={13} /></span>
        </div>
      </section>

      <section className="home-intro">
        <div className="container intro-grid">
          <span className="section-label">THE STACKPRISMA APPROACH</span>
          <div>
            <h2>
              Good ideas deserve
              <br />
              <span>better systems.</span>
            </h2>
            <p>
              We create digital products that help simplify the way you work,
              manage your ideas and move your plans forward. No unnecessary
              complexity. Just useful tools, thoughtfully put together.
            </p>
            <Link href="/about" className="underlined-link">
              Discover STACKPRISMA <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-products">
        <div className="container">
          <div className="section-topline">
            <span className="section-label">THE COLLECTION / 01</span>
            <Link href="/products" className="section-view-link">
              VIEW ALL PRODUCTS <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="products-heading-row">
            <h2 className="section-heading">
              Tools for the
              <br />
              <span>way forward.</span>
            </h2>
            <p className="section-description">
              Digital resources designed to make everyday work more organised,
              considered and effective.
            </p>
          </div>

          <div className="home-product-grid">
            {products.map((product) => (
              <Link
                href={product.href}
                className="home-product-card"
                key={product.number}
              >
                <div className="home-product-image">
                  <ProductPreview type={product.type} />
                  <span className="product-number">{product.number}</span>
                  <span className="product-card-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                <div className="product-card-meta">
                  <span>{product.tag}</span>
                  <span>{product.number} / 03</span>
                </div>

                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <span className="product-category">
                  {product.category} <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>

          <div className="products-bottom">
            <span>MORE WAYS TO BUILD BETTER</span>
            <Link href="/products">
              Explore the full collection <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-purpose">
        <div className="container purpose-grid">
          <div className="purpose-visual">
            <div className="purpose-large-number">03</div>
            <div className="purpose-visual-caption">
              <span>THOUGHTFUL BY DESIGN</span>
              <span>BUILT FOR REAL WORK</span>
            </div>
            <div className="purpose-circle">
              <MoveUpRight size={35} strokeWidth={1} />
            </div>
          </div>

          <div className="purpose-copy">
            <span className="section-label">MORE THAN TEMPLATES</span>
            <h2>
              Structure
              <br />
              creates room
              <br />
              <span>to grow.</span>
            </h2>
            <p>
              The right tools do more than organise information. They give
              your ideas direction, make decisions clearer and help turn
              intentions into consistent action.
            </p>
            <div className="purpose-points">
              <div>
                <Layers3 size={19} />
                <span>Clarity over complexity</span>
              </div>
              <div>
                <LayoutTemplate size={19} />
                <span>Practical by design</span>
              </div>
              <div>
                <ChartNoAxesCombined size={19} />
                <span>Built for progress</span>
              </div>
            </div>
            <Link href="/about" className="button button-primary">
              Our Approach <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-insights">
        <div className="container">
          <div className="section-topline">
            <span className="section-label">THE JOURNAL / 02</span>
            <Link href="/insights" className="section-view-link">
              ALL INSIGHTS <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="insights-heading-row">
            <div>
              <h2 className="section-heading">
                Ideas worth
                <br />
                <span>thinking about.</span>
              </h2>
              <p className="section-description">
                Perspectives on business, productivity, digital tools and
                building better ways to work.
              </p>
            </div>
            <div className="insights-side-note">
              <FileText size={22} strokeWidth={1.2} />
              <span>NOTES FOR THE<br />FORWARD-THINKING</span>
            </div>
          </div>

          <div className="home-articles-grid">
            {articles.map((article, index) => (
              <Link
                href={`/articles/${article.slug}`}
                className="home-article-card"
                key={article.slug}
              >
                <div className={`article-visual article-visual-${index + 1}`}>
                  <span className="article-visual-index">{article.date}</span>
                  <div className="article-visual-shape">
                    {index === 0 ? (
                      <Layers3 size={52} strokeWidth={0.8} />
                    ) : index === 1 ? (
                      <ChartNoAxesCombined size={52} strokeWidth={0.8} />
                    ) : (
                      <LayoutTemplate size={52} strokeWidth={0.8} />
                    )}
                  </div>
                  <span className="article-visual-brand">STACKPRISMA / NOTES</span>
                </div>

                <div className="article-card-meta">
                  <span>{article.category}</span>
                  <span>0{index + 1}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <span className="article-read-link">
                  READ ARTICLE <ArrowUpRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container home-cta-inner">
          <div>
            <span className="section-label">YOUR NEXT STEP STARTS HERE</span>
            <h2>
              Have something
              <br />
              <span>in mind?</span>
            </h2>
            <p>
              Tell us what you are building, organising or trying to improve.
              Let's explore the right digital solution for you.
            </p>
          </div>
          <div className="home-cta-action">
            <Link href="/contact" className="button button-primary">
              Start an Inquiry <ArrowUpRight size={16} />
            </Link>
            <span>LET'S MAKE SOMETHING USEFUL.</span>
          </div>
        </div>
      </section>
    </>
  )
}
