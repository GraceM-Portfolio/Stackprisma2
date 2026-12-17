
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers3,
  Lightbulb,
  Target,
} from 'lucide-react'

const principles = [
  {
    number: '01',
    icon: Compass,
    title: 'Clarity before complexity.',
    description:
      'Useful digital solutions begin with understanding the problem, the people involved and the work that needs to be done.',
  },
  {
    number: '02',
    icon: Target,
    title: 'Purpose in every detail.',
    description:
      'Every feature and process should serve a purpose. We value thoughtful architecture, practical decisions and considered design.',
  },
  {
    number: '03',
    icon: Layers3,
    title: 'Structure that supports growth.',
    description:
      'Good business systems make everyday operations easier to manage while leaving room for changing needs and future growth.',
  },
  {
    number: '04',
    icon: Lightbulb,
    title: 'Ideas made practical.',
    description:
      'We turn business requirements and useful ideas into digital solutions designed for real-world application.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <div className="about-breadcrumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <span>ABOUT</span>
          </div>

          <div className="about-hero-content">
            <span className="section-label">ABOUT STACKPRISMA</span>
            <h1>
              Better ways
              <br />
              to <span>build forward.</span>
            </h1>
            <div className="about-hero-aside">
              <p>
                STACKPRISMA develops practical business management systems,
                custom software and digital solutions that help businesses
                bring structure to their operations.
              </p>
              <span>BUILD. ORGANISE. GROW.</span>
            </div>
          </div>

          <div className="about-hero-bottom">
            <span>BUSINESS SYSTEMS / CUSTOM SOFTWARE</span>
            <span>IDEAS / STRUCTURE / EXECUTION</span>
          </div>
        </div>
      </section>

      <section className="about-intro">
        <div className="container about-intro-grid">
          <div>
            <span className="section-label">01 / THE IDEA</span>
            <span className="about-side-note">
              TECHNOLOGY SHOULD MAKE WORK MORE MANAGEABLE.
            </span>
          </div>

          <div className="about-intro-copy">
            <h2>
              Useful work begins
              <br />
              with <span>clear thinking.</span>
            </h2>
            <p>
              Running a business involves more than the work customers see.
              Information, people, finances, inventory, projects and
              responsibilities all need to work together.
            </p>
            <p>
              When these activities are scattered across disconnected
              processes, everyday operations become harder to manage.
              STACKPRISMA exists to help make that work more organised through
              practical software and digital solutions built around real
              business needs.
            </p>
          </div>
        </div>
      </section>

      <section className="about-statement">
        <div className="container">
          <span className="section-label">02 / OUR PERSPECTIVE</span>
          <div className="about-statement-content">
            <span>THE PRINCIPLE</span>
            <h2>
              Less unnecessary complexity.
              <br />
              More <em>meaningful progress.</em>
            </h2>
            <p>
              We focus on solutions that make processes clearer, information
              easier to manage and everyday work more effective.
            </p>
          </div>
          <span className="about-statement-mark">SP.</span>
        </div>
      </section>

      <section className="about-principles">
        <div className="container">
          <div className="about-principles-heading">
            <div>
              <span className="section-label">03 / WHAT GUIDES US</span>
              <h2>Our working principles.</h2>
            </div>
            <p>
              The thinking behind the systems we develop and the solutions we
              deliver.
            </p>
          </div>

          <div className="about-principles-grid">
            {principles.map((principle) => {
              const Icon = principle.icon

              return (
                <div className="about-principle" key={principle.number}>
                  <div className="about-principle-top">
                    <span>{principle.number}</span>
                    <Icon size={20} strokeWidth={1.4} />
                  </div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="about-offering">
        <div className="container about-offering-grid">
          <div>
            <span className="section-label">04 / WHAT WE DO</span>
            <h2>
              Business systems.
              <br />
              <span>Custom solutions.</span>
            </h2>
          </div>

          <div className="about-offering-content">
            <p>
              Our work centres on practical software for business operations.
              We develop systems for areas such as customer and employee
              management, inventory, billing, project delivery and
              procurement. We also take on custom software requirements
              where a business needs a solution beyond an existing system.
            </p>

            <Link href="/products" className="about-offering-link">
              Explore our systems <ArrowRight size={15} />
            </Link>
            <Link href="/insights" className="about-offering-link">
              Explore insights <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="about-final">
        <div className="container about-final-inner">
          <span className="section-label">THE NEXT STEP</span>
          <h2>
            Have an idea
            <br />
            worth <span>building?</span>
          </h2>
          <p>
            Tell us what your business needs, what you want to improve and
            where you would like to go next. Let's find a practical starting
            point.
          </p>
          <Link href="/contact" className="button button-primary">
            Start Your Project Today <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
