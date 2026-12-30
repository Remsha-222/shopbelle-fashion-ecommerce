import GarmentArt from '../components/product/GarmentArt'
import Button from '../components/ui/Button'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  useDocumentTitle('Page not found')
  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.art}>
        <GarmentArt garment="knit" color="#8E9A7E" backdrop="#CDB59E" speed="slow" label="A sage sweater" />
      </div>
      <div className={styles.copy}>
        <span className="eyebrow">Error 404</span>
        <h1>
          This page has gone <em>out of stock.</em>
        </h1>
        <p>The link may be old, or the piece may have moved. Let us take you somewhere nicer.</p>
        <Button to="/shop" size="lg">
          Back to the shop
        </Button>
      </div>
    </div>
  )
}
