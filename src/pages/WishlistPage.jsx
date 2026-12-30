import ProductGrid from '../components/product/ProductGrid'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { HeartIcon } from '../components/ui/Icons'
import PageHeader from '../components/ui/PageHeader'
import { useWishlist } from '../context/WishlistContext'
import { products } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { pluralise } from '../utils/format'

export default function WishlistPage() {
  useDocumentTitle('Wishlist')
  const { ids } = useWishlist()
  const saved = products.filter((p) => ids.includes(p.id))

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Wishlist' }]}
        title={<>Your <em>wishlist</em></>}
        intro={saved.length ? `${pluralise(saved.length, 'saved piece')}. Saved on this device.` : undefined}
      />
      <div className="container">
        {saved.length === 0 ? (
          <EmptyState
            icon={<HeartIcon width={30} height={30} />}
            title="No favourites yet"
            text="Tap the heart on any piece to save it here for later."
            action={<Button to="/shop">Discover the edit</Button>}
          />
        ) : (
          <ProductGrid products={saved} />
        )}
      </div>
    </>
  )
}
