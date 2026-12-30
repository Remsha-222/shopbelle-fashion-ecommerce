import { Link } from 'react-router-dom'
import styles from './Logo.module.css'

export default function Logo({ inverse = false }) {
  return (
    <Link to="/" className={`${styles.logo} ${inverse ? styles.inverse : ''}`} aria-label="ShopBelle home">
      Shop<em>Belle</em>
      <span className={styles.dot} aria-hidden="true" />
    </Link>
  )
}
