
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
    title: 'Products',
    links: [
      { label: 'All Products', href: '/products' },
      { label: 'SaaS Kits', href: '/products?category=saas-kits' },
      { label: 'Business Systems', href: '/products?category=business-systems' },
      { label: 'Templates & Tools', href: '/products?category=templates' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Insights', href: '/insights' },
      { label: 'Our Services', href: '/#services' },
      { label: 'Our Process', href: '/#process' },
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
        background: 'var(--black)',
        color: 'var(--white)',
        borderTop: '1px solid var(--dark-border)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--container)',
          margin: '0 auto',
          padding: '70px 5% 30px',
        }}
      >
        <div
          className="footer-cta"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '30px',
            paddingBottom: '48px',
            borderBottom: '1px solid var(--dark-border)',
          }}
        >
          <div>
            <span
              style={{
                color: 'var(--blue)',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '2px',
                textTransform: 'uppercase',
              }}
            >
              Have a project in mind?
            </span>

            <h2
              style={{
                margin: '14px 0 0',
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(32px, 4vw, 52px)',
                fontWeight: 400,
                lineHeight: 1.08,
              }}
            >
              Build something
              <br />
              <span style={{ color: 'var(--blue)' }}>exceptional.</span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="footer-cta-button"
            style={{
              background: 'var(--blue)',
              color: 'var(--black)',
              padding: '15px 23px',
              borderRadius: '50px',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '12px',
              fontWeight: 700,
              boxShadow: '0 0 22px var(--blue-glow)',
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
            gridTemplateColumns: '1.5fr repeat(3, 1fr)',
            gap: '45px',
            padding: '50px 0',
          }}
        >
          <div>
            <Link
              href="/"
              aria-label="STACKPRISMA home"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                color: 'var(--white)',
                textDecoration: 'none',
                fontSize: '19px',
                fontWeight: 800,
                letterSpacing: '1.3px',
              }}
            >
              <span
                style={{
                  width: '35px',
                  height: '35px',
                  display: 'grid',
                  placeItems: 'center',
                  border: '1px solid var(--blue)',
                  borderRadius: '9px',
                  color: 'var(--blue)',
                  boxShadow: '0 0 12px var(--blue-glow)',
                }}
              >
                S
              </span>
              STACK<span style={{ color: 'var(--blue)' }}>PRISMA</span>
            </Link>

            <p
              style={{
                maxWidth: '310px',
                margin: '20px 0 0',
                color: 'var(--grey)',
                fontSize: '13px',
                lineHeight: 1.85,
              }}
            >
              Premium digital products and custom technology solutions
              designed to help businesses work smarter, operate better
              and grow.
            </p>

            <p
              style={{
                color: 'var(--blue)',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '1.8px',
                marginTop: '20px',
              }}
            >
              BUILD. ORGANISE. GROW.
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '17px',
                marginTop: '24px',
              }}
            >
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                style={{ color: 'var(--white)' }}
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                style={{ color: 'var(--white)' }}
              >
                <Linkedin size={18} />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                style={{ color: 'var(--white)' }}
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3
                style={{
                  margin: '0 0 22px',
                  color: 'var(--white)',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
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
                  gap: '15px',
                }}
              >
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="footer-link"
                      style={{
                        color: 'var(--grey)',
                        fontSize: '12px',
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
            borderTop: '1px solid var(--dark-border)',
            paddingTop: '23px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <p
            style={{
              margin: 0,
              color: 'var(--grey)',
              fontSize: '11px',
            }}
          >
            © {year} STACKPRISMA. All rights reserved.
          </p>

          <Link
            href="/"
            style={{
              color: 'var(--blue)',
              fontSize: '11px',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            Back to top <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </footer>
  )
}
