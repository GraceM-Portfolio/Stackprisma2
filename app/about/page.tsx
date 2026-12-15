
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
      'We believe useful digital solutions begin with understanding the problem, not adding unnecessary features.',
  },
  {
    number: '02',
    icon: Target,
    title: 'Purpose in every detail.',
    description:
      'Every resource should have a reason to exist. We value thoughtful structure, practical decisions and considered design.',
  },
  {
    number: '03',
    icon: Layers3,
    title: 'Structure that supports growth.',
    description:
      'Good tools should make everyday work easier to manage and leave room for what comes next.',
  },
  {
    number: '04',
    icon: Lightbulb,
    title: 'Ideas made practical.',
    description:
      'We turn useful ideas into digital resources people can apply to their work, projects and ambitions.',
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
                STACKPRISMA is a digital products studio focused on creating
                useful tools, thoughtful resources and practical ideas for
                modern work.
              </p>
              <span>BUILD. ORGANISE. GROW.</span>
            </div>
          </div>

          <div className="about-hero-bottom">
            <span>INDEPENDENT DIGITAL PRODUCTS STUDIO</span>
            <span>IDEAS / STRUCTURE / EXECUTION</span>
          </div>
        </div>
      </section>

      <section className="about-intro">
        <div className="container about-intro-grid">
          <div>
            <span className="section-label">01 / THE IDEA</span>
            <span className="about-side-note">A MORE INTENTIONAL WAY OF WORKING.</span>
          </div>

          <div className="about-intro-copy">
            <h2>
              Useful work begins
              <br />
              with <span>clear thinking.</span>
            </h2>
            <p>
              The digital world offers no shortage of tools. But having more
              tools does not automatically make work easier, businesses more
              organised or ideas more achievable.
            </p>
            <p>
              STACKPRISMA exists to make the practical side of progress feel
              more manageable. We develop digital products and share ideas
              that help people bring structure to their work and move with
              greater intention.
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
              We focus on what helps people think clearly, work effectively
              and build something that lasts.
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
              The thinking behind the resources we create and the ideas we
              share.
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
              Practical resources.
              <br />
              <span>Thoughtful perspectives.</span>
            </h2>
          </div>

          <div className="about-offering-content">
            <p>
              Our work brings together two complementary areas: digital
              products designed to support everyday work, and editorial
              content that explores how to work, organise and build better.
            </p>

            <Link href="/products" className="about-offering-link">
              Explore digital products <ArrowRight size={15} />
            </Link>
            <Link href="/insights" className="about-offering-link">
              Read the journal <ArrowRight size={15} />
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
            Tell us what you're working on and where you need a little more
            structure. Let's find a useful starting point.
          </p>
          <Link href="/contact" className="button button-primary">
            Get in Touch <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
