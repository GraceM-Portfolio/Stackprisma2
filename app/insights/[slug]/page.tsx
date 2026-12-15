
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react'
import { articles, getArticle } from '@/lib/articles'

type ArticlePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }))
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)

  if (!article) {
    return { title: 'Article Not Found' }
  }

  return {
    title: article.title,
    description: article.excerpt,
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = getArticle(slug)

  if (!article) {
    notFound()
  }

  const currentIndex = articles.findIndex((item) => item.slug === slug)
  const nextArticle = articles[(currentIndex + 1) % articles.length]

  return (
    <article className="article-page">
      <div className="article-page-top">
        <div className="container">
          <div className="article-breadcrumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <Link href="/insights">INSIGHTS</Link>
            <span>/</span>
            <span>{article.category.toUpperCase()}</span>
          </div>

          <Link href="/insights" className="article-back-link">
            <ArrowLeft size={14} /> BACK TO INSIGHTS
          </Link>
        </div>
      </div>

      <header className="article-header">
        <div className="article-header-inner">
          <span className="article-category">{article.category}</span>

          <h1>{article.title}</h1>

          <p className="article-subtitle">{article.subtitle}</p>

          <div className="article-header-meta">
            <span>STACKPRISMA EDITORIAL</span>
            <span>{article.date}</span>
            <span><Clock3 size={13} /> {article.readingTime}</span>
          </div>
        </div>
      </header>

      <div className="article-cover">
        <div className="article-cover-inner">
          <span>STACKPRISMA / JOURNAL</span>
          <strong>
            IDEAS
            <br />
            INTO
            <br />
            ACTION.
          </strong>
          <span>THINK CLEARLY. WORK INTENTIONALLY.</span>
        </div>
      </div>

      <div className="article-reading-layout">
        <aside className="article-reading-aside">
          <span>IN THIS ARTICLE</span>
          <div>
            {article.sections.map((section, index) => (
              <a href={`#section-${index + 1}`} key={section.heading}>
                {String(index + 1).padStart(2, '0')} / {section.heading}
              </a>
            ))}
          </div>
          <Link href="/insights">
            <ArrowLeft size={13} /> ALL ARTICLES
          </Link>
        </aside>

        <div className="article-body">
          <p className="article-opening">{article.excerpt}</p>

          {article.sections.map((section, index) => (
            <section
              className="article-body-section"
              id={`section-${index + 1}`}
              key={section.heading}
            >
              <span className="article-section-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h2>{section.heading}</h2>

              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}

              {section.quote && (
                <blockquote className="article-quote">
                  <span>“</span>
                  <p>{section.quote}</p>
                </blockquote>
              )}
            </section>
          ))}

          <div className="article-end-mark">
            <span>END OF ARTICLE</span>
            <span>SP. / 2026</span>
          </div>
        </div>
      </div>

      <section className="article-next">
        <div className="container">
          <span className="section-label">CONTINUE READING</span>
          <div className="article-next-inner">
            <div>
              <span className="article-category">{nextArticle.category}</span>
              <h2>{nextArticle.title}</h2>
              <p>{nextArticle.excerpt}</p>
            </div>

            <Link
              href={`/insights/${nextArticle.slug}`}
              className="article-next-link"
            >
              NEXT ARTICLE <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </article>
  )
}
