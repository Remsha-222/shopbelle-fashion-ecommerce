import { useState } from 'react'
import GarmentArt from './GarmentArt'
import styles from './ProductGallery.module.css'

const VIEWS = [
  { id: 'front', label: 'Front' },
  { id: 'styled', label: 'Styled' },
  { id: 'detail', label: 'Detail' },
  { id: 'back', label: 'Back' },
]

export default function ProductGallery({ product, colorHex, colorName }) {
  const [active, setActive] = useState('front')

  return (
    <div className={styles.gallery}>
      <div className={styles.thumbs} role="tablist" aria-label="Product images">
        {VIEWS.map((view) => (
          <button
            key={view.id}
            type="button"
            role="tab"
            aria-selected={active === view.id}
            aria-label={`${view.label} view`}
            className={`${styles.thumb} ${active === view.id ? styles.activeThumb : ''}`}
            onClick={() => setActive(view.id)}
          >
            <GarmentArt garment={product.garment} color={colorHex} backdrop={product.backdrop} view={view.id} animate={false} label="" />
          </button>
        ))}
      </div>
      <div className={styles.main} role="tabpanel">
        <GarmentArt
          key={`${active}-${colorHex}`}
          garment={product.garment}
          color={colorHex}
          backdrop={product.backdrop}
          view={active}
          speed="slow"
          label={`${product.name} in ${colorName}, ${active} view`}
        />
        <span className={styles.caption}>{VIEWS.find((v) => v.id === active).label} view</span>
      </div>
    </div>
  )
}
