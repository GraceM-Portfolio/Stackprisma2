'use client'

import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  BarChart3,
  Cloud,
  Puzzle,
  FileText,
  Monitor,
  Rocket,
  Gem,
  Zap,
  ShieldCheck,
  Building2,
  Receipt,
  CalendarDays,
  Users,
  ContactRound,
  Boxes,
  Truck,
} from 'lucide-react'
import { useLocale } from '@/components/providers/LocaleProvider'
import { formatSystemPrice } from '@/lib/pricing'

const featuredProduct = {
  title: 'CompanyCore',
  slug: 'companycore',
  category: 'INTEGRATED BUSINESS MANAGEMENT',
  tagline: 'One business. One connected workspace.',
  description:
    'Bring inventory, procurement, bookings, staff, customer relationships and financial operations together in a single connected business system, with one login and role-specific workspaces.',
  price: 1299,
  image: '/images/products/companycore/homepage-hero.png',
}
