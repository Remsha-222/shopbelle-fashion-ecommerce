import styles from './SizeSelector.module.css'

export default function SizeSelector({ sizes, value, onChange, error }) {
  return (
    <div>
      <div className={styles.sizes} role="radiogroup" aria-label="Choose size" aria-invalid={Boolean(error)} aria-describedby={error ? 'size-error' : undefined}>
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            role="radio"
            aria-checked={value === size}
            className={`${styles.size} ${value === size ? styles.selected : ''} ${size.length > 3 ? styles.wide : ''}`}
            onClick={() => onChange(size)}
          >
            {size}
          </button>
        ))}
      </div>
      {error && (
        <p id="size-error" className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
