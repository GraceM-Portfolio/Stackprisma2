
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description:
    'Terms governing the use of the STACKPRISMA website, business systems and custom software services.',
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
            STACKPRISMA provides business management systems, commercial
            software solutions and custom digital development services.
            Our offerings are designed to help businesses organise
            operations, manage workflows and improve the way they work.
          </p>
          <p>
            This website provides information about our systems,
            capabilities, services and project enquiry process.
          </p>
        </section>

        <section>
          <h2>2. Website use</h2>
          <p>
            You agree to use this website lawfully and responsibly.
            You must not attempt unauthorised access, interfere with
            website operations, introduce malicious code or misuse
            website content and services.
          </p>
        </section>

        <section>
          <h2>3. Product and project enquiries</h2>
          <p>
            Submitting an enquiry through our website does not constitute
            a confirmed purchase, service agreement or commitment by
            either party to proceed with a project.
          </p>
          <p>
            Enquiries are reviewed to understand the customer's
            requirements, intended use and requested functionality.
            STACKPRISMA may request additional information before
            confirming the proposed scope and price.
          </p>
          <p>
            Any quotation will be based on the agreed requirements.
            Features, integrations, modules or workflow changes beyond
            the standard offering may require additional development
            and will be quoted separately.
          </p>
        </section>

        <section>
          <h2>4. Pricing and payment</h2>
          <p>
            Our systems are offered at one-time prices unless a
            different arrangement is expressly agreed in writing.
            Published prices describe the standard offering and do
            not automatically include additional functionality or
            requirements outside its stated scope.
          </p>
          <p>
            Where applicable, the standard price includes initial
            setup, configuration and basic customisation of supported
            existing features. Additional modules, substantial
            workflow changes, new functionality and extra integrations
            may be subject to separate quotations.
          </p>
          <p>
            Before work begins, the final scope, total agreed price
            and payment arrangement will be confirmed. This may
            include an agreed commitment fee, which is credited
            towards the total project price. The remaining balance
            will be payable according to the agreed arrangement,
            generally before final handover.
          </p>
          <p>
            No payment obligation arises merely from submitting
            an enquiry. Payment terms apply once they have been
            agreed between STACKPRISMA and the customer.
          </p>
        </section>

        <section>
          <h2>5. Project scope and delivery</h2>
          <p>
            Work is undertaken according to the requirements and
            deliverables agreed before commencement. Requests that
            materially change the agreed scope may affect pricing,
            delivery timelines or both.
          </p>
          <p>
            Any additional work should be discussed and agreed
            separately before it is undertaken. Delivery estimates
            are communicated as part of the individual project
            agreement.
          </p>
        </section>

        <section>
          <h2>6. Intellectual property and usage rights</h2>
          <p>
            Unless otherwise stated, website text, branding, graphics,
            layouts and original materials are owned by STACKPRISMA
            or used with permission.
          </p>
          <p>
            Ownership and permitted use of software, source code,
            reusable components, custom-developed materials and
            other project deliverables will be determined by the
            agreement made with the customer.
          </p>
          <p>
            Purchasing or commissioning a system does not automatically
            transfer ownership of STACKPRISMA's pre-existing software,
            frameworks, reusable components or intellectual property.
            Any specific transfer or licence must be expressly agreed.
          </p>
          <p>
            You may not reproduce, redistribute, resell or commercially
            exploit STACKPRISMA website materials without appropriate
            permission.
          </p>
        </section>

        <section>
          <h2>7. Editorial content</h2>
          <p>
            Articles, guides and other editorial materials are provided
            for general informational and educational purposes. They
            should not be treated as professional, legal, financial
            or business advice.
          </p>
        </section>

        <section>
          <h2>8. Third-party services</h2>
          <p>
            Our website or software solutions may use or link to
            third-party services, platforms or integrations. Their
            availability, functionality and terms may be governed
            by their respective providers.
          </p>
          <p>
            STACKPRISMA does not control external services and is
            not responsible for changes to their availability or
            policies.
          </p>
        </section>

        <section>
          <h2>9. Website availability</h2>
          <p>
            We may update, modify or temporarily restrict access
            to website features. We do not guarantee uninterrupted
            website availability.
          </p>
        </section>

        <section>
          <h2>10. Changes to these terms</h2>
          <p>
            These terms may be revised as our website and services
            develop. Updated terms will be published on this page
            with a revised date.
          </p>
        </section>

        <section>
          <h2>11. Contact</h2>
          <p>
            For questions about these terms or our services,
            please use the project enquiry page.
          </p>
        </section>
      </div>
    </div>
  )
}
