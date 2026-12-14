
import Link from 'next/link'
import {
  ArrowRight,
  Instagram,
  Linkedin,
  Youtube,
  ArrowUpRight,
} from 'lucide-react'

const footerGroups = [
  {
    title: 'Products',
    links: [
      { label: 'All Products', href: '/products' },
      { label: 'Templates', href: '/products#templates' },
      { label: 'Planners', href: '/products#planners' },
      { label: 'Customisation', href: '/contact' },
    ],
  },
  {
    title: 'Insights',
    links: [
      { label: 'Articles', href: '/insights' },
      { label: 'Business', href: '/insights?category=business' },
      { label: 'Productivity', href: '/insights?category=productivity' },
      { label: 'Guides', href: '/insights?category=guides' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our Story', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'FAQs', href: '/contact#faq' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M24 2L46 43H2L24 2Z" fill="white" />
              <path d="M24 2L29 32L46 43H2L24 2Z" fill="#A9A9A9" />
              <path d="M24 2L29 32L17 43H2L24 2Z" fill="#F8F7F5" />
              <path d="M29 32L46 43H17L29 32Z" fill="#777777" />
            </svg>
            <span>STACKPRISMA</span>
          </Link>

          <p className="footer-tagline">Build. Grow. Succeed.</p>

          <p className="footer-description">
            Premium digital products and practical insights
            for people ready to work smarter and grow.
          </p>

          <div className="footer-socials">
            <Link href="https://www.instagram.com/" aria-label="Instagram">
              <Instagram size={18} />
            </Link>
            <Link href="https://www.linkedin.com/" aria-label="LinkedIn">
              <Linkedin size={18} />
            </Link>
            <Link href="https://www.youtube.com/" aria-label="YouTube">
              <Youtube size={18} />
            </Link>
          </div>
        </div>

        {footerGroups.map((group) => (
          <div className="footer-column" key={group.title}>
            <h3>{group.title}</h3>

            {group.links.map((link) => (
              <Link href={link.href} key={link.label}>
                {link.label}
              </Link>
            ))}
          </div>
        ))}

        <div className="footer-newsletter">
          <h3>Stay Connected</h3>
          <p>
            Get practical insights, new product updates
            and ideas to help you grow.
          </p>

          <Link href="/insights" className="footer-newsletter-link">
            Explore Insights
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} STACKPRISMA. All rights reserved.</p>

        <div>
          <Link href="/privacy">Privacy Policy</Link>
          <span>·</span>
          <Link href="/terms">Terms of Service</Link>
        </div>

        <Link href="#top" className="back-to-top" aria-label="Back to top">
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </footer>
  )
}
