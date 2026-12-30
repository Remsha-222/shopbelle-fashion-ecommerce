import EditorialBanner from '../components/home/EditorialBanner'
import FeaturedCategories from '../components/home/FeaturedCategories'
import Hero from '../components/home/Hero'
import Marquee from '../components/home/Marquee'
import Newsletter from '../components/home/Newsletter'
import ProductRail from '../components/home/ProductRail'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useProducts } from '../hooks/useProducts'
import { sortProducts } from '../utils/filters'

export default function HomePage() {
  useDocumentTitle()
  const { products, loading } = useProducts()

  const newArrivals = sortProducts(products.filter((p) => p.isNew), 'newest').slice(0, 4)
  const bestSellers = sortProducts(products.filter((p) => p.isBestseller), 'rating').slice(0, 4)

  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedCategories />
      <ProductRail
        id="new-arrivals"
        eyebrow="Just in"
        title={
          <>
            New <em>arrivals</em>
          </>
        }
        intro="The latest pieces from the Winter Atelier edit, in limited runs."
        products={newArrivals}
        loading={loading}
        link={{ to: '/shop?sort=newest', label: 'Shop new in' }}
      />
      <EditorialBanner />
      <ProductRail
        id="best-sellers"
        eyebrow="Most loved"
        title={
          <>
            Best <em>sellers</em>
          </>
        }
        intro="The pieces our customers come back for, season after season."
        products={bestSellers}
        loading={loading}
        link={{ to: '/shop?sort=rating', label: 'View all' }}
      />
      <Newsletter />
    </>
  )
}
