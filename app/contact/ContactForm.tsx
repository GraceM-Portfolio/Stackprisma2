
'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

type ContactFormProps = {
  selectedProduct?: string
}

const productOptions = [
  { value: 'companypro', label: 'CompanyPro — Company & Employee Management' },
  { value: 'stockpilot', label: 'StockPilot — Inventory & Profit Management' },
  { value: 'billflow', label: 'BillFlow — Billing & Financial Management' },
  { value: 'projectdesk', label: 'ProjectDesk — Project & Team Management' },
  { value: 'procurepro', label: 'ProcurePro — Procurement & Supplier Management' },
  { value: 'custom', label: 'Custom Software / Additional Requirements' },
  { value: 'other', label: 'Other Enquiry' },
]

const timelineOptions = [
  'As soon as possible',
  'Within 2 weeks',
  'Within a month',
  'Flexible',
]

export default function ContactForm({
  selectedProduct = '',
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false)

  const validProduct = productOptions.some(
    (product) => product.value === selectedProduct,
  )

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="contact-form-wrapper">
      {submitted ? (
        <div className="contact-form-success" role="status">
          <CheckCircle2 size={34} strokeWidth={1.5} />

          <span className="section-label">ENQUIRY PREVIEW</span>

          <h3>Thank you for your interest.</h3>

          <p>
            The enquiry service is being prepared for launch.
            Your information has not been sent or stored.
            Please check back once the service is available.
          </p>

          <button
            type="button"
            className="button button-secondary"
            onClick={() => setSubmitted(false)}
          >
            Return to form
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-intro">
            <span className="section-label">PROJECT ENQUIRY</span>
            <h2>Tell us what you're building.</h2>
            <p>
              Share your requirements and the system you're interested in.
              We'll review your enquiry and discuss the appropriate scope,
              configuration and pricing.
            </p>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="contact-name">Your name *</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email address *</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contact-business">
              Business or project name
            </label>
            <input
              id="contact-business"
              name="business"
              type="text"
              placeholder="Your business or project"
              autoComplete="organization"
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-product">
              Which system or service interests you? *
            </label>
            <select
              id="contact-product"
              name="product"
              defaultValue={validProduct ? selectedProduct : ''}
              required
            >
              <option value="" disabled>
                Select a system or service
              </option>

              {productOptions.map((product) => (
                <option key={product.value} value={product.value}>
                  {product.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="contact-details">
              Tell us about your requirements *
            </label>
            <textarea
              id="contact-details"
              name="details"
              rows={6}
              placeholder="Describe your business, what you need the system to manage, and any specific features or workflows you have in mind."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-timeline">Preferred timeline</label>
            <select
              id="contact-timeline"
              name="timeline"
              defaultValue=""
            >
              <option value="" disabled>
                Select a preferred timeline
              </option>

              {timelineOptions.map((timeline) => (
                <option key={timeline} value={timeline}>
                  {timeline}
                </option>
              ))}
            </select>
          </div>

          <p className="contact-form-disclaimer">
            Submitting this form will not currently send or store your
            information. The enquiry service will be connected before
            the website launches.
          </p>

          <button
            type="submit"
            className="button button-primary contact-submit"
          >
            Review enquiry
            <ArrowRight size={17} />
          </button>
        </form>
      )}
    </div>
  )
}
