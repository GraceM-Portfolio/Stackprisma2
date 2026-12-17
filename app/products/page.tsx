
import type { Metadata } from 'next'
import ProductsCatalogue from './ProductsCatalogue'

export const metadata: Metadata = {
  title: 'Business Systems',
  description:
    'Explore STACKPRISMA business management systems for company administration, inventory, billing, project delivery and procurement.',
}

export default function ProductsPage() {
  return <ProductsCatalogue />
}
