
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how STACKPRISMA approaches personal information and privacy across its website and services.',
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
            This Privacy Policy explains how STACKPRISMA ("we", "our"
            or "us") approaches personal information in connection
            with this website, business management systems and
            related services.
          </p>
          <p>
            We aim to handle personal information responsibly and
            use it only for purposes connected to our operations
            and the services requested.
          </p>
        </section>

        <section>
          <h2>2. Information you provide</h2>
          <p>
            Depending on how you interact with STACKPRISMA, you
            may provide information such as:
          </p>
          <ul>
            <li>Your name and email address.</li>
            <li>Your business or organisation name.</li>
            <li>Project requirements and service enquiries.</li>
            <li>Information you choose to include in communications.</li>
          </ul>
          <p>
            The contact form currently displayed on this website
            is a demonstration interface. It does not transmit
            or store form submissions.
          </p>
          <p>
            This policy will be updated when a working enquiry
            service is introduced to explain the information
            collected and how it is processed.
          </p>
        </section>

        <section>
          <h2>3. How information may be used</h2>
          <p>
            When the relevant services become operational,
            information provided may be used to:
          </p>
          <ul>
            <li>Respond to project and general enquiries.</li>
            <li>Understand business needs and technical requirements.</li>
            <li>Prepare quotations and discuss project scope.</li>
            <li>Communicate about agreed projects and services.</li>
            <li>Provide customer support and service-related updates.</li>
          </ul>
        </section>

        <section>
          <h2>4. Sharing and third-party services</h2>
          <p>
            We do not intend to sell personal information.
            Information may be processed by third-party service
            providers where necessary to operate the website,
            communicate with customers or provide requested services.
          </p>
          <p>
            Where such providers are introduced, their role and
            relevant data processing arrangements should be
            reflected in this policy.
          </p>
        </section>

        <section>
          <h2>5. Data security and retention</h2>
          <p>
            We recognise the importance of protecting personal
            information. Appropriate safeguards should be applied
            to information handled through operational services.
          </p>
          <p>
            Personal information should only be retained for as
            long as reasonably necessary for the purpose for which
            it was collected, subject to applicable legal and
            operational requirements.
          </p>
          <p>
            Specific security measures and retention periods
            depend on the services and systems used to process
            the information.
          </p>
        </section>

        <section>
          <h2>6. Your choices and privacy rights</h2>
          <p>
            You may choose not to provide optional information
            when making an enquiry.
          </p>
          <p>
            Where personal information is processed through our
            operational services, you may contact us to ask about
            the information associated with you or to raise a
            privacy-related request.
          </p>
          <p>
            Applicable privacy rights may depend on your location
            and the laws governing the relevant processing.
          </p>
        </section>

        <section>
          <h2>7. External websites and services</h2>
          <p>
            This website may contain links to third-party websites
            or services. We are not responsible for their privacy
            practices, content or policies. We encourage you to
            review their privacy policies independently.
          </p>
        </section>

        <section>
          <h2>8. Changes to this policy</h2>
          <p>
            This policy may be updated as STACKPRISMA introduces
            new website features, enquiry services and business
            solutions. The latest version will be published on
            this page with an updated date.
          </p>
        </section>

        <section>
          <h2>9. Contact</h2>
          <p>
            For privacy-related enquiries, please use the project
            enquiry page on this website.
          </p>
        </section>
      </div>
    </div>
  )
}
