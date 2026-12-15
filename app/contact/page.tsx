
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Start an Inquiry',
  description:
    'Tell STACKPRISMA about your project, digital product requirements or customisation request.',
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
            <span>CONTACT</span>
          </div>

          <div className="contact-hero-content">
            <span className="section-label">LET'S START A CONVERSATION</span>
            <h1>
              Tell us what
              <br />
              you're <span>building.</span>
            </h1>
            <p>
              Have a project in mind or looking for a digital resource that
              fits the way you work? Share a little about it.
            </p>
          </div>

          <div className="contact-hero-bottom">
            <span>NEW PROJECTS / PRODUCT INQUIRIES</span>
            <span>WE'D LIKE TO HEAR FROM YOU.</span>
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
              Tell us what you need, what you're trying to achieve and any
              details that could help us understand your request.
            </p>

            <div className="contact-sidebar-divider" />

            <div className="contact-sidebar-note">
              <span>01 / SUBMIT YOUR REQUEST</span>
              <span>02 / WE REVIEW THE SCOPE</span>
              <span>03 / YOU RECEIVE A QUOTE</span>
            </div>

            <div className="contact-sidebar-divider" />

            <div className="contact-direct">
              <span>GENERAL ENQUIRIES</span>
              <p>
                <Mail size={15} />
                Use the inquiry form to share your details.
              </p>
            </div>

            <Link href="/products" className="contact-back-link">
              <ArrowLeft size={14} /> EXPLORE PRODUCTS
            </Link>
          </aside>

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <span className="section-label">PROJECT INQUIRY</span>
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
