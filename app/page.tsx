
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Layers3,
  LayoutTemplate,
  Code2,
  Cloud,
  Workflow,
  FileText,
  ChartNoAxesCombined,
  Check,
  MoveUpRight,
} from 'lucide-react'

const products = [
  {
    number: '01',
    category: 'NOTION TEMPLATES',
    title: 'The Personal HQ',
    description: 'Bring your goals, projects, routines and everyday priorities into one organised workspace.',
    type: 'notion',
    price: 'CUSTOM ENQUIRIES',
  },
  {
    number: '02',
    category: 'BUSINESS TEMPLATES',
    title: 'The Business Toolkit',
    description: 'Practical business documents, trackers and resources designed to simplify operations.',
    type: 'business',
    price: 'CUSTOM ENQUIRIES',
  },
  {
    number: '03',
    category: 'WEBSITE TEMPLATES',
    title: 'The Digital Presence',
    description: 'A considered digital foundation for businesses ready to establish their online presence.',
    type: 'website',
    price: 'CUSTOM ENQUIRIES',
  },
]

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'Website Development',
    description: 'Custom websites and digital experiences designed around your business, your audience and your objectives.',
  },
  {
    number: '02',
    icon: Layers3,
    title: 'Business Systems',
    description: 'Structured digital workspaces, operational tools and practical systems that make everyday work easier.',
  },
  {
    number: '03',
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Modern cloud infrastructure and deployment solutions for reliable, scalable digital products.',
  },
  {
    number: '04',
    icon: Workflow,
    title: 'Integrations & Automation',
    description: 'Connected tools and streamlined workflows that reduce repetitive work and improve efficiency.',
  },
]

const process = [
  {
    number: '01',
    title: 'Discover',
    description: 'We understand your requirements, objectives and the problem you want to solve.',
  },
  {
    number: '02',
    title: 'Define',
    description: 'We establish the scope, recommended approach, deliverables and project quotation.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Once approved, we design, build and refine the agreed digital solution.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Your completed solution is reviewed, handed over and ready for use.',
  },
]

const articles = [
  {
    category: 'PRODUCTIVITY',
    number: '01',
    title: 'Why a better system starts with knowing what is not working.',
    description: 'Before adding another tool to your workflow, take a closer look at the way you already work.',
    slug: 'why-a-better-system-starts-with-knowing-what-is-not-working',
  },
  {
    category: 'BUSINESS',
    number: '02',
    title: 'Building a business that does not depend on memory.',
    description: 'Simple documentation and repeatable processes can make everyday business operations easier.',
    slug: 'building-a-business-that-does-not-depend-on-memory',
  },
  {
    category: 'DIGITAL WORK',
    number: '03',
    title: 'Your digital workspace should work as hard as you do.',
    description: 'A practical look at creating a digital environment that supports focus and better decisions.',
    slug: 'your-digital-workspace-should-work-as-hard-as-you-do',
  },
]

function ProductPreview({ type }: { type: string }) {
  if (type === 'notion') {
    return (
      <div className="new-product-art notion-art">
        <div className="notion-art-top">
          <span>PERSONAL HQ</span>
          <span>WORKSPACE / 01</span>
        </div>
        <div className="notion-art-title">Make room<br />for what matters.</div>
        <div className="notion-art-grid">
          <div><span>01</span><strong>Goals</strong></div>
          <div><span>02</span><strong>Projects</strong></div>
          <div><span>03</span><strong>Routines</strong></div>
        </div>
        <div className="notion-art-bottom">YOUR LIFE. YOUR SYSTEM.</div>
      </div>
    )
  }

  if (type === 'business') {
    return (
      <div className="new-product-art business-art">
        <div className="business-art-top">
          <span>BUSINESS TOOLKIT</span>
          <span>2026 / OVERVIEW</span>
        </div>
        <div className="business-art-title">Know your numbers.</div>
        <div className="business-art-stats">
          <div><span>REVENUE</span><strong>$8,450</strong></div>
          <div><span>EXPENSES</span><strong>$2,180</strong></div>
        </div>
        <div className="business-art-chart">
          {[35, 58, 44, 75, 52, 88, 66, 100, 72, 90, 60, 82].map((height, i) => (
            <span key={i} style={{ height: `${height}%` }} />
          ))}
        </div>
        <div className="business-art-bottom">TRACK / PLAN / GROW</div>
      </div>
    )
  }

  return (
    <div className="new-product-art website-art">
      <div className="website-art-browser">
        <div className="website-art-dots"><i /><i /><i /></div>
        <span>YOURBRAND.COM</span>
      </div>
      <div className="website-art-content">
        <span>INDEPENDENT CREATIVE STUDIO</span>
        <strong>Make room for something remarkable.</strong>
        <div>DISCOVER MORE ↗</div>
      </div>
      <div className="website-art-footer">
        <span>DESIGN WITH INTENTION.</span>
        <span>EST. 2026</span>
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="sp-hero">
        <div className="sp-hero-image" />
        <div className="sp-hero-overlay" />

        <div className="container sp-hero-inner">
          <div className="sp-hero-content">
            <span className="sp-eyebrow">
              <i /> DIGITAL PRODUCTS / TECHNOLOGY / IDEAS
            </span>

            <h1>
              Build.
              <br />
              Organise.
              <br />
              <span>Grow.</span>
            </h1>

            <p>
              Digital products, custom solutions and practical resources
              for people and businesses moving forward.
            </p>

            <div className="sp-hero-actions">
              <Link href="/products" className="sp-action-lime">
                Explore the collection <ArrowUpRight size={17} />
              </Link>
              <Link href="/contact" className="sp-action-outline">
                Discuss a project <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="sp-hero-side">
            <span>INDEPENDENT DIGITAL STUDIO</span>
            <span>DESIGNED WITH INTENTION.</span>
          </div>
        </div>

        <div className="container sp-hero-bottom">
          <span>STACKPRISMA / DIGITAL STUDIO</span>
          <a href="#collection">SCROLL TO EXPLORE <ArrowRight size={14} /></a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="sp-intro">
        <div className="container sp-intro-grid">
          <div className="sp-intro-label">
            <span className="sp-section-index">01 / THE STUDIO</span>
            <span className="section-label">THE STACKPRISMA APPROACH</span>
          </div>

          <div className="sp-intro-content">
            <h2>
              Better tools.
              <br />
              Clearer thinking.
              <br />
              <span>More room to grow.</span>
            </h2>
            <div className="sp-intro-bottom">
              <p>
                We bring together digital products, technology and practical
                thinking to help simplify work and turn ideas into something
                useful. From ready-to-explore resources to custom digital
                solutions, everything starts with purpose.
              </p>
              <Link href="/about" className="sp-underlined-link">
                Discover the studio <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT COLLECTION */}
      <section className="sp-collection" id="collection">
        <div className="container">
          <div className="sp-section-top">
            <span className="sp-section-index">02 / THE COLLECTION</span>
            <Link href="/products" className="sp-top-link">
              EXPLORE ALL PRODUCTS <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="sp-collection-heading">
            <div>
              <span className="section-label">DIGITAL PRODUCTS</span>
              <h2>Useful by design.<br /><span>Ready for what's next.</span></h2>
            </div>
            <p>
              Carefully considered digital resources for organising your
              work, managing your business and building your next idea.
            </p>
          </div>

          <div className="sp-product-grid">
            {products.map((product) => (
              <Link href="/products" className="sp-product-card" key={product.number}>
                <div className={`sp-product-art ${product.type}`}>
                  <ProductPreview type={product.type} />
                  <span className="sp-product-number">{product.number}</span>
                  <span className="sp-product-arrow"><ArrowUpRight size={19} /></span>
                </div>
                <div className="sp-product-info">
                  <div className="sp-product-meta">
                    <span>{product.category}</span>
                    <span>{product.price}</span>
                  </div>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <span className="sp-product-link">
                    VIEW PRODUCT CATEGORY <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="sp-collection-bottom">
            <span>MORE TOOLS. MORE POSSIBILITIES.</span>
            <Link href="/products">View the full collection <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* CUSTOM SERVICES */}
      <section className="sp-services">
        <div className="container">
          <div className="sp-section-top">
            <span className="sp-section-index">03 / CUSTOM SOLUTIONS</span>
            <span className="sp-dark-note">BUILT AROUND YOUR REQUIREMENTS</span>
          </div>

          <div className="sp-services-heading">
            <div>
              <span className="section-label">BEYOND THE PRODUCTS</span>
              <h2>Technology that<br /><span>moves you forward.</span></h2>
            </div>
            <div className="sp-services-description">
              <p>
                Have a specific challenge or an idea that needs building?
                We work on tailored digital solutions designed around
                real business requirements.
              </p>
              <Link href="/contact" className="sp-dark-link">
                Explore custom services <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="sp-services-grid">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Link href="/contact" className="sp-service-card" key={service.number}>
                  <div className="sp-service-card-top">
                    <span>{service.number}</span>
                    <Icon size={25} strokeWidth={1.2} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="sp-service-arrow"><ArrowUpRight size={18} /></span>
                </Link>
              )
            })}
          </div>

          <div className="sp-services-bottom">
            <span>HAVE A PROJECT IN MIND?</span>
            <Link href="/contact">Let's discuss what you need <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sp-process">
        <div className="container">
          <div className="sp-section-top">
            <span className="sp-section-index">04 / HOW WE WORK</span>
            <span className="section-label">A CLEARER PROCESS</span>
          </div>

          <div className="sp-process-heading">
            <h2>From first idea<br />to <span>finished solution.</span></h2>
            <p>
              Good work starts with understanding the problem. Our process
              keeps every project considered, clear and purposeful.
            </p>
          </div>

          <div className="sp-process-grid">
            {process.map((step) => (
              <div className="sp-process-step" key={step.number}>
                <span className="sp-process-number">{step.number}</span>
                <div className="sp-process-line" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="sp-journal">
        <div className="container">
          <div className="sp-section-top">
            <span className="sp-section-index">05 / THE JOURNAL</span>
            <Link href="/insights" className="sp-top-link">
              ALL INSIGHTS <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="sp-journal-heading">
            <div>
              <span className="section-label">THINKING / LEARNING / BUILDING</span>
              <h2>Ideas worth<br /><span>moving forward with.</span></h2>
            </div>
            <p>
              Perspectives on business, productivity, digital tools and
              the decisions that shape the way we work.
            </p>
          </div>

          <div className="sp-articles-grid">
            {articles.map((article) => (
              <Link href={`/insights/${article.slug}`} className="sp-article-card" key={article.slug}>
                <div className="sp-article-art">
                  <span>STACKPRISMA / NOTES</span>
                  <div className="sp-article-symbol">
                    {article.number === '01' ? <Layers3 size={43} strokeWidth={1} /> :
                      article.number === '02' ? <ChartNoAxesCombined size={43} strokeWidth={1} /> :
                        <LayoutTemplate size={43} strokeWidth={1} />}
                  </div>
                  <span>{article.number} / 03</span>
                </div>
                <div className="sp-article-meta">
                  <span>{article.category}</span>
                  <span>{article.number}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <span className="sp-article-read">READ ARTICLE <ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="sp-final-cta">
        <div className="container sp-final-cta-inner">
          <div>
            <span className="sp-section-index">06 / YOUR NEXT MOVE</span>
            <h2>
              Have an idea?
              <br />
              <span>Let's build it.</span>
            </h2>
            <p>
              Whether you need a digital product, a better business system
              or a custom-built solution, let's start with a conversation.
            </p>
          </div>
          <div className="sp-final-cta-action">
            <Link href="/contact" className="sp-cta-button">
              Start an enquiry <ArrowUpRight size={18} />
            </Link>
            <span>BUILD. ORGANISE. GROW.</span>
          </div>
        </div>
      </section>
    </>
  )
}
