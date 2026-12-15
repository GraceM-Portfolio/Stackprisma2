
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How STACKPRISMA approaches privacy and personal information.',
}

export default function PrivacyPage() {
  return (
    <div className="legal-page section">
      <div className="container legal-container">
        <span className="section-label">STACKPRISMA / LEGAL</span>
        <h1>Privacy Policy</h1>
        <p className="legal-intro">
          Your information deserves to be handled with care.
        </p>

        <p className="legal-updated">Last updated: December 2026</p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            This Privacy Policy explains how STACKPRISMA (“we”, “our” or
            “us”) approaches information collected through this website.
            By using this website, you acknowledge this policy.
          </p>
        </section>

        <section>
          <h2>2. Information you provide</h2>
          <p>
            You may choose to provide information such as your name, email
            address, business details and project requirements when making
            an enquiry.
          </p>
          <p>
            The contact form currently displayed on this website is a
            demonstration interface and does not transmit or store your
            submissions. This policy must be updated when a working
            submission service is introduced.
          </p>
        </section>

        <section>
          <h2>3. How information may be used</h2>
          <p>
            When enquiry services become operational, information you
            provide may be used to respond to enquiries, understand project
            requirements, prepare quotations and provide requested
            services.
          </p>
        </section>

        <section>
          <h2>4. Sharing information</h2>
          <p>
            We do not intend to sell personal information. If third-party
            services are introduced to operate the website or process
            enquiries, this policy will be updated to explain their role.
          </p>
        </section>

        <section>
          <h2>5. Data security and retention</h2>
          <p>
            Appropriate safeguards should be applied to personal
            information handled through our services. Retention periods
            will depend on the purpose for which information is collected
            and applicable legal requirements.
          </p>
        </section>

        <section>
          <h2>6. Your choices</h2>
          <p>
            You may choose not to provide optional information. Once
            enquiry services are operational, contact us through the
            published contact details to ask about information associated
            with your enquiry.
          </p>
        </section>

        <section>
          <h2>7. Changes to this policy</h2>
          <p>
            This policy may be updated as STACKPRISMA introduces new
            website features and services. The latest version will be
            published on this page.
          </p>
        </section>

        <section>
          <h2>8. Contact</h2>
          <p>
            For privacy-related enquiries, use the contact page on this
            website.
          </p>
        </section>
      </div>
    </div>
  )
}
