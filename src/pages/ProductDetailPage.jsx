import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ColorSwatches from '../components/product/ColorSwatches'
import ProductGallery from '../components/product/ProductGallery'
import ProductGrid from '../components/product/ProductGrid'
import SizeSelector from '../components/product/SizeSelector'
import WishlistButton from '../components/product/WishlistButton'
import Button from '../components/ui/Button'
import { BagIcon, ReturnIcon, TruckIcon } from '../components/ui/Icons'
import PageHeader from '../components/ui/PageHeader'
import QuantityStepper from '../components/ui/QuantityStepper'
import Rating from '../components/ui/Rating'
import SectionHeading from '../components/ui/SectionHeading'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { categories, getProductBySlug, getRelatedProducts } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatPrice } from '../utils/format'
import NotFoundPage from './NotFoundPage'
import styles from './ProductDetailPage.module.css'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  // Remount the view when the slug changes so options reset for each product.
  return product ? <ProductView key={product.id} product={product} /> : <NotFoundPage />
}

function ProductView({ product }) {
  useDocumentTitle(product.name)
  const { addToCart } = useCart()
  const { notify } = useToast()
  const singleSize = product.sizes.length === 1
  const [color, setColor] = useState(product.colors[0].name)
  const [size, setSize] = useState(singleSize ? product.sizes[0] : '')
  const [quantity, setQuantity] = useState(1)
  const [sizeError, setSizeError] = useState('')
  const [added, setAdded] = useState(false)
  const category = categories.find((c) => c.id === product.category)
  const colorHex = product.colors.find((c) => c.name === color).hex

  const handleAdd = () => {
    if (!size) {
      setSizeError('Please choose a size first.')
      return
    }
    addToCart({ product, color, size, quantity })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
    notify(`${quantity} × ${product.name} added to your bag`, { action: { to: '/cart', label: 'View bag' } })
  }

  return (
    <>
      <div className={styles.crumbs}>
        <PageHeader
          crumbs={[
            { label: 'Shop', to: '/shop' },
            { label: category.label, to: `/shop?category=${category.id}` },
            { label: product.name },
          ]}
        />
      </div>

      <div className={`container ${styles.layout}`}>
        <ProductGallery product={product} colorHex={colorHex} colorName={color} />

        <div className={styles.info}>
          <span className="eyebrow">{category.label}</span>
          <h1 className={styles.title}>{product.name}</h1>
          <div className={styles.meta}>
            <p className={styles.price}>
              {product.compareAt && <s>{formatPrice(product.compareAt)}</s>}
              {formatPrice(product.price)}
            </p>
            <Rating value={product.rating} count={product.reviews} />
          </div>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.option}>
            <div className={styles.optionHead}>
              <span>Colour</span>
              <strong>{color}</strong>
            </div>
            <ColorSwatches colors={product.colors} value={color} onChange={setColor} />
          </div>

          <div className={styles.option}>
            <div className={styles.optionHead}>
              <span>Size</span>
              {!singleSize && (
                <Link to="/contact" className={styles.sizeGuide}>
                  Size guide
                </Link>
              )}
            </div>
            <SizeSelector
              sizes={product.sizes}
              value={size}
              onChange={(value) => {
                setSize(value)
                setSizeError('')
              }}
              error={sizeError}
            />
          </div>

          <div className={styles.option}>
            <div className={styles.optionHead}>
              <span>Quantity</span>
            </div>
            <div className={styles.buyRow}>
              <QuantityStepper value={quantity} onChange={setQuantity} />
              <Button size="lg" className={`${styles.addButton} ${added ? styles.added : ''}`} onClick={handleAdd}>
                <BagIcon width={18} height={18} />
                {added ? 'Added to bag' : `Add to bag · ${formatPrice(product.price * quantity)}`}
              </Button>
              <WishlistButton product={product} variant="inline" />
            </div>
          </div>

          <ul className={styles.perks}>
            <li>
              <TruckIcon /> Free shipping on orders over $250
            </li>
            <li>
              <ReturnIcon /> Free 30-day returns and exchanges
            </li>
          </ul>

          <details className={styles.details} open>
            <summary>Details & care</summary>
            <ul>
              {product.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </details>
          <details className={styles.details}>
            <summary>Shipping & returns</summary>
            <p>
              Orders ship within 1 to 2 working days. Returns are free within 30 days of delivery for unworn
              pieces with tags attached. (This is a demo store, so no real orders are placed.)
            </p>
          </details>
        </div>
      </div>

      <section className={`container ${styles.related}`} aria-labelledby="related-title">
        <SectionHeading
          eyebrow="Complete the look"
          title={
            <span id="related-title">
              You may <em>also like</em>
            </span>
          }
        />
        <ProductGrid products={getRelatedProducts(product)} />
      </section>
    </>
  )
}
