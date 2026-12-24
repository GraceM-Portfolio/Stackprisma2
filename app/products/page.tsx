import type { Metadata } from 'next'
import ProductsCatalogue from './ProductsCatalogue'

export const metadata: Metadata = {
  title: 'Business Management Systems',
  description:
    'Explore STACKPRISMA’s premium business management software for inventory, assets, procurement, bookings, staff, payroll, customer relationships and financial operations. Your business. Your data. Your control.',
}

export default function ProductsPage() {
  return <ProductsCatalogue />
}
