
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms governing the use of the STACKPRISMA website and services.',
}

export default function TermsPage() {
  return (
    <div className="legal-page section">
      <div className="container legal-container">
        <span className="section-label">STACKPRISMA / LEGAL</span>
        <h1>Terms of Use</h1>
        <p className="legal-intro">
          A clear understanding of how this website and our services work.
        </p>

        <p className="legal-updated">Last updated: December 2026</p>

        <section>
          <h2>1. About STACKPRISMA</h2>
          <p>
            STACKPRISMA presents digital products, templates, resources
            and practical editorial content. The website allows visitors
            to explore our work and make enquiries about potential
            projects.
          </p>
        </section>

        <section>
          <h2>2. Website use</h2>
          <p>
            You agree to use this website lawfully and not to interfere
            with its operation, attempt unauthorised access or misuse its
            content and services.
          </p>
        </section>

        <section>
          <h2>3. Product enquiries</h2>
          <p>
            Product descriptions and previews are provided to explain
            potential offerings. An enquiry does not constitute a
            confirmed order, purchase or agreement to provide a service.
          </p>
          <p>
            Project scope, pricing, delivery arrangements and any
            applicable usage rights will be confirmed separately before
            work begins.
          </p>
        </section>

        <section>
          <h2>4. Intellectual property</h2>
          <p>
            Unless otherwise stated, website text, branding, graphics,
            layouts and original materials are owned by STACKPRISMA or
            used with permission.
          </p>
          <p>
            You may not reproduce, redistribute, sell or commercially
            exploit website materials without appropriate permission.
          </p>
        </section>

        <section>
          <h2>5. Editorial content</h2>
          <p>
            Articles and guides are provided for general informational
            and educational purposes. They should not be treated as
            professional, legal, financial or business advice.
          </p>
        </section>

        <section>
          <h2>6. Third-party services</h2>
          <p>
            The website may link to external websites or services.
            STACKPRISMA does not control the content, policies or
            availability of those external services.
          </p>
        </section>

        <section>
          <h2>7. Website availability</h2>
          <p>
            We may update, modify or temporarily restrict access to
            website features. We do not guarantee uninterrupted
            availability.
          </p>
        </section>

        <section>
          <h2>8. Changes to these terms</h2>
          <p>
            These terms may be revised as the website and services
            develop. Continued use of the website after an update
            constitutes acknowledgement of the revised terms.
          </p>
        </section>

        <section>
          <h2>9. Contact</h2>
          <p>
            For questions about these terms, please use the contact
            page.
          </p>
        </section>
      </div>
    </div>
  )
}
