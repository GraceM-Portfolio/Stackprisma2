
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Start Your Project',
  description:
    'Tell STACKPRISMA about your business, management system requirements or custom software project.',
}

type ContactPageProps = {
  searchParams: Promise<{
    product?: string
  }>
}

export default async function ContactPage({
  searchParams,
}: ContactPageProps) {
  const params = await searchParams
  const selectedProduct = params.product ?? ''

  return (
    <>
      <section className="contact-hero">
        <div className="container">
          <div className="contact-breadcrumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <span>START A PROJECT</span>
          </div>

          <div className="contact-hero-content">
            <span className="section-label">LET'S START A CONVERSATION</span>
            <h1>
              Tell us what
              <br />
              you're <span>building.</span>
            </h1>
            <p>
              Looking for a business management system or a custom
              software solution? Tell us what you need and what
              you're looking to achieve.
            </p>
          </div>

          <div className="contact-hero-bottom">
            <span>BUSINESS SYSTEMS / CUSTOM SOFTWARE</span>
            <span>LET'S BUILD SOMETHING THAT WORKS.</span>
          </div>
        </div>
      </section>

      <section className="contact-main">
        <div className="container contact-main-grid">
          <aside className="contact-sidebar">
            <span className="section-label">START HERE</span>
            <h2>
              A little context
              <br />
              goes a long way.
            </h2>
            <p>
              Tell us about your business, the challenges you're
              trying to solve and the workflows you'd like to improve.
              The more context you provide, the better we can
              understand your requirements.
            </p>

            <div className="contact-sidebar-divider" />

            <div className="contact-sidebar-note">
              <span>01 / SUBMIT YOUR ENQUIRY</span>
              <span>02 / WE REVIEW YOUR REQUIREMENTS</span>
              <span>03 / SCOPE & PRICING AGREED</span>
            </div>

            <div className="contact-sidebar-divider" />

            <div className="contact-direct">
              <span>GENERAL ENQUIRIES</span>
              <p>
                <Mail size={15} />
                Use the enquiry form to share your details.
              </p>
            </div>

            <Link href="/products" className="contact-back-link">
              <ArrowLeft size={14} /> EXPLORE OUR SYSTEMS
            </Link>
          </aside>

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <span className="section-label">PROJECT ENQUIRY</span>
              <span>ALL FIELDS MARKED * ARE REQUIRED</span>
            </div>

            <ContactForm selectedProduct={selectedProduct} />
          </div>
        </div>
      </section>

      <section className="contact-bottom">
        <div className="container contact-bottom-inner">
          <div>
            <span className="section-label">NOT SURE WHERE TO START?</span>
            <h2>
              That's alright.
              <br />
              <span>Start with an idea.</span>
            </h2>
          </div>
          <Link href="/insights" className="contact-bottom-link">
            Explore the journal <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
