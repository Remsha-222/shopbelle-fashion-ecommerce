import { formatPrice } from '../../utils/format'
import styles from './PriceFilter.module.css'

/** Dual-handle price range built from two native range inputs. */
export default function PriceFilter({ min, max, limits, onChange, step = 10 }) {
  const span = limits.max - limits.min
  const left = ((min - limits.min) / span) * 100
  const right = 100 - ((max - limits.min) / span) * 100

  return (
    <div className={styles.price}>
      <div className={styles.values}>
        <span>{formatPrice(min)}</span>
        <span>{formatPrice(max)}</span>
      </div>
      <div className={styles.slider} style={{ '--left': `${left}%`, '--right': `${right}%` }}>
        <span className={styles.track} aria-hidden="true" />
        <input
          type="range"
          min={limits.min}
          max={limits.max}
          step={step}
          value={min}
          aria-label="Minimum price"
          onChange={(e) => onChange({ min: Math.min(Number(e.target.value), max - step), max })}
        />
        <input
          type="range"
          min={limits.min}
          max={limits.max}
          step={step}
          value={max}
          aria-label="Maximum price"
          onChange={(e) => onChange({ min, max: Math.max(Number(e.target.value), min + step) })}
        />
      </div>
    </div>
  )
}
