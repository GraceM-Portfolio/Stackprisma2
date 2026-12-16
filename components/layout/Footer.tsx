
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
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-cta">
          <div className="footer-cta-content">
            <span className="footer-eyebrow">
              Have a project in mind?
            </span>

            <h2>
              Build something
              <br />
              <span>exceptional.</span>
            </h2>
          </div>

          <Link href="/contact" className="footer-cta-button">
            Start a Project
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Link
              href="/"
              className="footer-logo"
              aria-label="STACKPRISMA home"
            >
              <span className="footer-logo-mark">S</span>
              <span>
                STACK<span>PRISMA</span>
              </span>
            </Link>

            <p className="footer-description">
              Premium digital products and custom technology solutions
              designed to help businesses work smarter, operate better
              and grow.
            </p>

            <p className="footer-tagline">
              BUILD. ORGANISE. GROW.
            </p>

            <div className="footer-socials">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div className="footer-column" key={group.title}>
              <h3>{group.title}</h3>

              <ul className="footer-links">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>
            © {year} STACKPRISMA. All rights reserved.
          </p>

          <div className="footer-bottom-links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>

          <Link href="/" className="back-to-top">
            Back to top
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </footer>
  )
}
