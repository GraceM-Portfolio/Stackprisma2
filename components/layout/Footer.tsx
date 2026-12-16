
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
      { label: 'All Products', href: '/products' },
      { label: 'Notion Templates', href: '/products#notion-templates' },
      { label: 'Business Templates', href: '/products#business-templates' },
      { label: 'Website Templates', href: '/products#website-templates' },
      { label: 'Planners & Trackers', href: '/products#planners' },
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'Insights', href: '/insights' },
      { label: 'Business', href: '/insights?category=business' },
      { label: 'Productivity', href: '/insights?category=productivity' },
      { label: 'Finance', href: '/insights?category=finance' },
      { label: 'Guides', href: '/insights?category=guides' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Start a Project', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#080808] text-white">
      {/* TOP BRAND STATEMENT */}
      <div className="mx-auto w-[90%] max-w-[1440px] border-b border-white/15 py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <span className="mb-4 block text-[10px] font-bold tracking-[0.22em] text-[#D5FF27]">
              STACKPRISMA DIGITAL STUDIO
            </span>
            <h2 className="max-w-[700px] font-serif text-4xl font-normal leading-[1.05] tracking-tight md:text-6xl">
              Better tools.
              <br />
              <span className="text-[#D5FF27]">Better possibilities.</span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex min-h-[46px] w-fit items-center gap-4 rounded-full bg-[#D5FF27] px-6 text-xs font-bold text-black transition-all hover:-translate-y-1 hover:bg-[#E4FF72]"
          >
            Start a Project
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      {/* FOOTER MAIN */}
      <div className="mx-auto grid w-[90%] max-w-[1440px] grid-cols-2 gap-x-8 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
        {/* BRAND */}
        <div className="col-span-2 max-w-[330px] lg:col-span-1">
          <Link href="/" className="mb-5 inline-flex items-center gap-3">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              className="h-9 w-9"
              aria-hidden="true"
            >
              <path d="M24 2L46 43H2L24 2Z" fill="#F8F7F5" />
              <path d="M24 2L29 32L46 43H2L24 2Z" fill="#A9A9A9" />
              <path d="M24 2L29 32L17 43H2L24 2Z" fill="#FFFFFF" />
              <path d="M29 32L46 43H17L29 32Z" fill="#777777" />
            </svg>

            <span className="text-sm font-bold tracking-[0.16em]">
              STACK<span className="font-normal text-white/60">PRISMA</span>
            </span>
          </Link>

          <p className="mb-3 font-serif text-2xl text-[#D5FF27]">
            Build. Organise. Grow.
          </p>

          <p className="max-w-[290px] text-xs leading-7 text-white/50">
            Premium digital products and custom digital solutions
            designed to help individuals and businesses work smarter.
          </p>

          <div className="mt-7 flex items-center gap-3">
            <Link
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/60 transition-colors hover:border-[#D5FF27] hover:text-[#D5FF27]"
            >
              <Instagram size={16} />
            </Link>

            <Link
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/60 transition-colors hover:border-[#D5FF27] hover:text-[#D5FF27]"
            >
              <Linkedin size={16} />
            </Link>

            <Link
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/60 transition-colors hover:border-[#D5FF27] hover:text-[#D5FF27]"
            >
              <Youtube size={16} />
            </Link>
          </div>
        </div>

        {/* LINK GROUPS */}
        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.18em] text-[#D5FF27]">
              {group.title}
            </h3>

            <ul className="space-y-4">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-white/55 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* CONTACT STRIP */}
      <div className="border-y border-white/10">
        <div className="mx-auto flex w-[90%] max-w-[1440px] flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="mb-1 block text-[9px] font-bold tracking-[0.18em] text-white/40">
              HAVE A QUESTION?
            </span>
            <p className="text-sm text-white/80">
              Let's create something that moves you forward.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-3 text-xs font-bold text-[#D5FF27] transition-colors hover:text-white"
          >
            Get in touch
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="mx-auto flex w-[90%] max-w-[1440px] flex-col gap-4 py-6 text-[10px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} STACKPRISMA. All rights reserved.
        </p>

        <p className="tracking-[0.12em]">
          BUILD. ORGANISE. GROW.
        </p>

        <Link
          href="#top"
          className="inline-flex w-fit items-center gap-2 transition-colors hover:text-[#D5FF27]"
        >
          Back to top
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </footer>
  )
}
