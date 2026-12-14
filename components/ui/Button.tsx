
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'light'
  className?: string
}

export default function Button({
  href,
  children,
  variant = 'primary',
  className = '',
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`sp-button sp-button-${variant} ${className}`}
    >
      <span>{children}</span>
      <ArrowRight size={17} strokeWidth={1.8} />
    </Link>
  )
}
