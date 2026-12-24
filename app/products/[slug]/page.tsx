import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  MessageSquareText,
  Settings2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import RegionalPrice from '@/components/products/RegionalPrice'

type Preview = [title: string, description: string, image: string]

type Product = {
  name: string
  price: number
  category: string
  tagline: string
  description: string
  image: string
  overview: string
  idealFor: string
  note: string
  seats: number
  themes: number
  features: Preview[]
  previews: Preview[]
  includes: string[]
