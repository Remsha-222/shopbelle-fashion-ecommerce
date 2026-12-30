import { CloseIcon } from '../ui/Icons'
import styles from './ActiveFilters.module.css'

export default function ActiveFilters({ chips, onClear }) {
  if (chips.length === 0) return null
  return (
    <div className={styles.chips} aria-label="Active filters">
      {chips.map((chip) => (
        <button key={chip.key} type="button" className={styles.chip} onClick={chip.onRemove} aria-label={`Remove filter: ${chip.label}`}>
          {chip.label}
          <CloseIcon width={14} height={14} />
        </button>
      ))}
      <button type="button" className={styles.clear} onClick={onClear}>
        Clear all
      </button>
    </div>
  )
}
