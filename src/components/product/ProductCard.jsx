import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'
import { formatPrice } from '../../utils/format'
import ColorSwatches from './ColorSwatches'
import GarmentArt from './GarmentArt'
import WishlistButton from './WishlistButton'
import styles from './ProductCard.module.css'

export default function ProductCard({ product, index = 0 }) {
  const [color, setColor] = useState(product.colors[0].name)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const { addToCart } = useCart()
  const { notify } = useToast()
  const hex = product.colors.find((c) => c.name === color)?.hex
  const url = `/product/${product.slug}`

  const quickAdd = (size) => {
    addToCart({ product, color, size, quantity: 1 })
    notify(`${product.name} (${color}, ${size}) added to your bag`, { action: { to: '/cart', label: 'View bag' } })
  }

  const handleMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    setTilt({
      x: ((event.clientY - rect.top) / rect.height - 0.5) * -6,
      y: ((event.clientX - rect.left) / rect.width - 0.5) * 8,
    })
  }

  return (
    <article className={styles.card} style={{ '--delay': `${(index % 4) * 90}ms` }}>
      <div
        className={styles.media}
        onPointerMove={handleMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ '--rx': `${tilt.x}deg`, '--ry': `${tilt.y}deg` }}
      >
        <Link to={url} className={styles.imageLink} aria-label={`View ${product.name}`}>
          <GarmentArt
            garment={product.garment}
            color={hex}
            backdrop={product.backdrop}
            label={`${product.name} in ${color}`}
          />
        </Link>

        {product.badge && <span className={`${styles.badge} ${styles[product.badge.toLowerCase()]}`}>{product.badge}</span>}

        <div className={styles.wishlist}>
          <WishlistButton product={product} />
        </div>

        <div className={styles.quickAdd}>
          <span className={styles.quickLabel}>Quick add</span>
          <div className={styles.quickSizes}>
            {product.sizes.map((size) => (
              <button key={size} type="button" onClick={() => quickAdd(size)} aria-label={`Add ${product.name}, size ${size}, to bag`}>
                {size === 'One size' ? 'Add to bag' : size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.row}>
          <h3 className={styles.name}>
            <Link to={url}>{product.name}</Link>
          </h3>
          <p className={styles.price}>
            {product.compareAt && <s>{formatPrice(product.compareAt)}</s>}
            <span>{formatPrice(product.price)}</span>
          </p>
        </div>
        <div className={styles.row}>
          <ColorSwatches colors={product.colors} value={color} onChange={setColor} size="sm" />
          <span className={styles.colorName}>{color}</span>
        </div>
      </div>
    </article>
  )
}
