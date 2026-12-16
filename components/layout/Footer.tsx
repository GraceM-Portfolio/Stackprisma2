
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Linkedin,
  Youtube,
} from 'lucide-react'

const footerGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'Digital Products', href: '/products' },
      { label: 'Custom Solutions', href: '/contact' },
      { label: 'Our Process', href: '/#process' },
      { label: 'Get Started', href: '/contact' },
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'Insights', href: '/insights' },
      { label: 'Technology', href: '/insights?category=technology' },
      { label: 'Business', href: '/insights?category=business' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
    ],
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="site-footer"
      style={{
        backgroundColor: 'var(--black)',
        color: 'var(--white)',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '75px 5% 35px',
        }}
      >
        <div
          className="footer-cta"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '30px',
            paddingBottom: '55px',
            borderBottom: '1px solid rgba(248,247,245,0.16)',
          }}
        >
          <div>
            <span
              style={{
                color: 'var(--lime)',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '2px',
                textTransform: 'uppercase',
              }}
            >
              Have a project in mind?
            </span>
            <h2
              style={{
                fontSize: 'clamp(30px, 4vw, 52px)',
                lineHeight: 1.1,
                fontWeight: 500,
                marginTop: '14px',
                maxWidth: '650px',
              }}
            >
              Better tools.
              <br />
              Better possibilities.
            </h2>
          </div>

          <Link
            href="/contact"
            style={{
              backgroundColor: 'var(--lime)',
              color: 'var(--black)',
              padding: '16px 23px',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '13px',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            Start a Project <ArrowRight size={16} />
          </Link>
        </div>

        <div
          className="footer-main"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.6fr repeat(3, 1fr)',
            gap: '50px',
            padding: '55px 0',
          }}
        >
          <div>
            <Link
              href="/"
              aria-label="STACKPRISMA home"
              style={{
                color: 'var(--white)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '20px',
                fontWeight: 800,
                letterSpacing: '1.5px',
              }}
            >
              <span
                style={{
                  width: '34px',
                  height: '34px',
                  border: '1px solid var(--lime)',
                  color: 'var(--lime)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                S
              </span>
              STACK<span style={{ color: 'var(--lime)' }}>PRISMA</span>
            </Link>

            <p
              style={{
                color: 'var(--grey)',
                fontSize: '14px',
                lineHeight: 1.9,
                maxWidth: '310px',
                marginTop: '22px',
              }}
            >
              Premium digital products and custom technology solutions
              built to help businesses work smarter, operate better and grow.
            </p>

            <p
              style={{
                color: 'var(--lime)',
                fontSize: '12px',
                letterSpacing: '1.5px',
                fontWeight: 700,
                marginTop: '20px',
              }}
            >
              BUILD. ORGANISE. GROW.
            </p>

            <div
              style={{
                display: 'flex',
                gap: '17px',
                marginTop: '25px',
              }}
            >
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                style={{ color: 'var(--white)' }}
              >
                <Instagram size={19} />
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                style={{ color: 'var(--white)' }}
              >
                <Linkedin size={19} />
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                style={{ color: 'var(--white)' }}
              >
                <Youtube size={19} />
              </a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3
                style={{
                  fontSize: '12px',
                  color: 'var(--white)',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  marginBottom: '23px',
                }}
              >
                {group.title}
              </h3>

              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}
              >
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      style={{
                        color: 'var(--grey)',
                        fontSize: '13px',
                        textDecoration: 'none',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(248,247,245,0.16)',
            paddingTop: '25px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '18px',
          }}
        >
          <p
            style={{
              color: 'var(--grey)',
              fontSize: '12px',
            }}
          >
            © {year} STACKPRISMA. All rights reserved.
          </p>

          <Link
            href="/"
            style={{
              color: 'var(--lime)',
              fontSize: '12px',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
            }}
          >
            Back to top <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </footer>
  )
}
