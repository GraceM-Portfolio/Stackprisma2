
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react'
import { articles } from '@/lib/articles'

export default function InsightsPage() {
  const featuredArticle = articles.find((article) => article.featured) ?? articles[0]
  const otherArticles = articles.filter(
    (article) => article.slug !== featuredArticle.slug
  )

  const categories = ['All Articles', 'Business', 'Productivity', 'Finance', 'Guides']

  return (
    <>
      <section className="insights-hero">
        <div className="container">
          <div className="insights-breadcrumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <span>INSIGHTS</span>
          </div>

          <div className="insights-hero-content">
            <div>
              <span className="section-label">THE STACKPRISMA JOURNAL</span>
              <h1>
                Ideas for
                <br />
                <span>moving forward.</span>
              </h1>
            </div>

            <div className="insights-hero-aside">
              <p>
                Perspectives, practical guides and considered ideas on
                business, productivity, digital tools and the work of building
                something meaningful.
              </p>
              <span>THINK CLEARLY. WORK INTENTIONALLY.</span>
            </div>
          </div>

          <div className="insights-hero-bottom">
            <span>THE JOURNAL / 2026</span>
            <span>THOUGHTFUL IDEAS. PRACTICAL APPLICATION.</span>
          </div>
        </div>
      </section>

      <section className="insights-featured">
        <div className="container">
          <div className="insights-section-heading">
            <span className="section-label">01 / EDITOR'S SELECTION</span>
            <span className="insights-index">FEATURED READING</span>
          </div>

          <Link
            href={`/insights/${featuredArticle.slug}`}
            className="featured-article"
          >
            <div className="featured-visual">
              <div className="featured-visual-top">
                <span>STACKPRISMA / JOURNAL</span>
                <span>VOL. 001</span>
              </div>
              <div className="featured-visual-center">
                <span>THE ART OF WORKING BETTER</span>
                <strong>
                  CLARITY
                  <br />
                  BEFORE
                  <br />
                  COMPLEXITY.
                </strong>
                <span>AN EDITORIAL PERSPECTIVE / 01</span>
              </div>
              <div className="featured-visual-bottom">
                <span>IDEAS INTO ACTION.</span>
                <span>SP.</span>
              </div>
            </div>

            <div className="featured-content">
              <span className="article-category">
                {featuredArticle.category}
              </span>
              <h2>{featuredArticle.title}</h2>
              <p>{featuredArticle.excerpt}</p>

              <div className="article-meta">
                <span>{featuredArticle.date}</span>
                <span><Clock3 size={13} /> {featuredArticle.readingTime}</span>
              </div>

              <span className="article-read-link">
                READ FEATURED ARTICLE <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="insights-library">
        <div className="container">
          <div className="insights-section-heading">
            <div>
              <span className="section-label">02 / THE LIBRARY</span>
              <h2>Explore the journal.</h2>
            </div>
            <span className="insights-index">
              {String(articles.length).padStart(2, '0')} ARTICLES
            </span>
          </div>

          <div className="insights-category-list">
            {categories.map((category, index) => (
              <span
                className={index === 0 ? 'active' : ''}
                key={category}
              >
                {category}
              </span>
            ))}
          </div>

          <div className="insights-article-grid">
            {otherArticles.map((article, index) => (
              <article className="insights-article-card" key={article.slug}>
                <Link
                  href={`/insights/${article.slug}`}
                  className={`article-card-visual article-visual-${index + 1}`}
                >
                  <span className="article-visual-number">
                    0{index + 2}
                  </span>
                  <span className="article-visual-title">
                    {index === 0 ? (
                      <>BUILD<br />WITH<br />CLARITY.</>
                    ) : (
                      <>MAKE<br />SPACE<br />TO THINK.</>
                    )}
                  </span>
                  <span className="article-visual-footer">
                    STACKPRISMA / JOURNAL
                  </span>
                  <span className="article-visual-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>

                <div className="article-card-content">
                  <span className="article-category">{article.category}</span>
                  <h3>
                    <Link href={`/insights/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h3>
                  <p>{article.excerpt}</p>

                  <div className="article-meta">
                    <span>{article.date}</span>
                    <span><Clock3 size={13} /> {article.readingTime}</span>
                  </div>

                  <Link
                    href={`/insights/${article.slug}`}
                    className="article-card-link"
                  >
                    READ ARTICLE <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="insights-bottom-cta">
        <div className="container">
          <span className="section-label">KEEP BUILDING</span>
          <div className="insights-bottom-inner">
            <h2>
              Good ideas deserve
              <br />
              <span>good execution.</span>
            </h2>
            <div>
              <p>
                Explore practical digital tools designed to help you put
                better ideas into action.
              </p>
              <Link href="/products" className="button button-primary">
                Explore Products <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
