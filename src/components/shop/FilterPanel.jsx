import { categories } from '../../data/products'
import Button from '../ui/Button'
import { CloseIcon } from '../ui/Icons'
import PriceFilter from './PriceFilter'
import styles from './FilterPanel.module.css'

export default function FilterPanel({
  selected,
  onToggleCategory,
  price,
  priceLimits,
  onPriceChange,
  counts,
  onReset,
  open,
  onClose,
  resultCount,
}) {
  return (
    <>
      <div className={`${styles.backdrop} ${open ? styles.backdropOpen : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`${styles.panel} ${open ? styles.open : ''}`} aria-label="Product filters">
        <div className={styles.header}>
          <h2>Filters</h2>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close filters">
            <CloseIcon />
          </button>
        </div>

        <fieldset className={styles.group}>
          <legend>Category</legend>
          {categories.map((category) => {
            const checked = selected.includes(category.id)
            return (
              <label key={category.id} className={`${styles.option} ${checked ? styles.checked : ''}`}>
                <input type="checkbox" checked={checked} onChange={() => onToggleCategory(category.id)} />
                <span className={styles.box} aria-hidden="true" />
                <span className={styles.optionLabel}>{category.label}</span>
                <span className={styles.count}>{counts[category.id] ?? 0}</span>
              </label>
            )
          })}
        </fieldset>

        <fieldset className={styles.group}>
          <legend>Price</legend>
          <PriceFilter min={price.min} max={price.max} limits={priceLimits} onChange={onPriceChange} />
        </fieldset>

        <div className={styles.footer}>
          <Button variant="secondary" size="sm" onClick={onReset}>
            Clear all
          </Button>
          <Button size="sm" className={styles.showResults} onClick={onClose}>
            Show {resultCount} results
          </Button>
        </div>
      </aside>
    </>
  )
}
