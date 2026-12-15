
'use client'

import { useState } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'

const productOptions = [
  { value: 'notion', label: 'Notion Templates' },
  { value: 'business', label: 'Business Templates' },
  { value: 'website', label: 'Website Templates' },
  { value: 'planners', label: 'Planners & Trackers' },
  { value: 'social', label: 'Social Media Templates' },
  { value: 'finance', label: 'Budget & Finance Trackers' },
  { value: 'other', label: 'Something else' },
]

const budgetOptions = [
  'Under $50',
  '$50 – $100',
  '$100 – $250',
  '$250 – $500',
  '$500+',
  'Not sure yet',
]

const timelineOptions = [
  'As soon as possible',
  'Within 2–4 weeks',
  'Within 1–2 months',
  'Flexible',
]

export default function ContactForm({
  selectedProduct,
}: {
  selectedProduct: string
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    business: '',
    product: productOptions.some((item) => item.value === selectedProduct)
      ? selectedProduct
      : '',
    details: '',
    budget: '',
    timeline: '',
  })

  const [attempted, setAttempted] = useState(false)

  function updateField(
    field: keyof typeof form,
    value: string
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAttempted(true)
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="inquiry-form-grid">
        <label className="inquiry-field">
          <span>YOUR NAME *</span>
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            value={form.name}
            onChange={(event) => updateField('name', event.target.value)}
            required
          />
        </label>

        <label className="inquiry-field">
          <span>EMAIL ADDRESS *</span>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            required
          />
        </label>
      </div>

      <label className="inquiry-field">
        <span>BUSINESS OR PROJECT NAME</span>
        <input
          type="text"
          name="business"
          placeholder="Your business or project (optional)"
          value={form.business}
          onChange={(event) => updateField('business', event.target.value)}
        />
      </label>

      <label className="inquiry-field">
        <span>WHAT ARE YOU INTERESTED IN? *</span>
        <select
          name="product"
          value={form.product}
          onChange={(event) => updateField('product', event.target.value)}
          required
        >
          <option value="">Select a product category</option>
          {productOptions.map((option) => (
            <option value={option.value} key={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label className="inquiry-field">
        <span>TELL US ABOUT WHAT YOU NEED *</span>
        <textarea
          name="details"
          placeholder="What are you looking to create, organise or improve? Include any requirements or ideas you already have."
          rows={6}
          value={form.details}
          onChange={(event) => updateField('details', event.target.value)}
          required
        />
      </label>

      <div className="inquiry-form-grid">
        <label className="inquiry-field">
          <span>ESTIMATED BUDGET</span>
          <select
            name="budget"
            value={form.budget}
            onChange={(event) => updateField('budget', event.target.value)}
          >
            <option value="">Select a range</option>
            {budgetOptions.map((option) => (
              <option value={option} key={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="inquiry-field">
          <span>IDEAL TIMELINE</span>
          <select
            name="timeline"
            value={form.timeline}
            onChange={(event) => updateField('timeline', event.target.value)}
          >
            <option value="">Select a timeline</option>
            {timelineOptions.map((option) => (
              <option value={option} key={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="inquiry-form-footer">
        <p>
          Submitting an inquiry does not commit you to a purchase. We will
          review the requirements and establish the scope before providing
          a quote.
        </p>

        <button type="submit" className="button button-primary">
          Review Inquiry <ArrowUpRight size={16} />
        </button>
      </div>

      {attempted && (
        <div className="inquiry-form-notice" role="status">
          <CheckCircle2 size={19} />
          <div>
            <strong>Your form is ready for connection.</strong>
            <p>
              The inquiry service has not been connected yet, so your details
              have not been sent or stored. We'll connect the submission
              service before the website goes live.
            </p>
          </div>
        </div>
      )}
    </form>
  )
}
