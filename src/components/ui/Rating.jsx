import { StarIcon } from './Icons'
import styles from './Rating.module.css'

const Stars = () => Array.from({ length: 5 }, (_, i) => <StarIcon key={i} width={14} height={14} />)

export default function Rating({ value, count }) {
  return (
    <div className={styles.rating} aria-label={`Rated ${value} out of 5 from ${count} reviews`}>
      <span className={styles.stars} aria-hidden="true">
        <span className={styles.empty}>
          <Stars />
        </span>
        <span className={styles.filled} style={{ width: `${(value / 5) * 100}%` }}>
          <Stars />
        </span>
      </span>
      <span className={styles.text}>
        {value.toFixed(1)} <span>({count})</span>
      </span>
    </div>
  )
}
