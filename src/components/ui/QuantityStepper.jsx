import { MAX_QUANTITY } from '../../utils/cart'
import { MinusIcon, PlusIcon } from './Icons'
import styles from './QuantityStepper.module.css'

export default function QuantityStepper({ value, onChange, min = 1, max = MAX_QUANTITY, label = 'Quantity', size = 'md' }) {
  return (
    <div className={`${styles.stepper} ${styles[size]}`} role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
      >
        <MinusIcon width={16} height={16} />
      </button>
      <output aria-live="polite" aria-label={`${label}: ${value}`}>
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
      >
        <PlusIcon width={16} height={16} />
      </button>
    </div>
  )
}
