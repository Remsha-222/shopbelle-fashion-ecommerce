import { ProductCardSkeleton } from '../ui/Skeleton'
import ProductCard from './ProductCard'
import styles from './ProductGrid.module.css'

export default function ProductGrid({ products, loading = false, skeletons = 8, columns = 4 }) {
  return (
    <div className={styles.grid} style={{ '--cols': columns }} aria-busy={loading}>
      {loading
        ? Array.from({ length: skeletons }, (_, i) => <ProductCardSkeleton key={i} />)
        : products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
    </div>
  )
}
