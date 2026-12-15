
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="not-found-page">
      <div className="container not-found-content">
        <span className="section-label">404 / PAGE NOT FOUND</span>

        <h1>
          This page
          <br />
          doesn't exist.
        </h1>

        <p>
          The page may have moved, or the address may be incorrect.
          Let's get you back on track.
        </p>

        <Link href="/" className="button button-primary">
          <ArrowLeft size={17} />
          Back to homepage
        </Link>
      </div>
    </section>
  )
}
