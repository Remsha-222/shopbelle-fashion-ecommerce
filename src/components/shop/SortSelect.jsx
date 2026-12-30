import { SORT_OPTIONS } from '../../utils/filters'
import styles from './SortSelect.module.css'

export default function SortSelect({ value, onChange }) {
  return (
    <label className={styles.sort}>
      <span>Sort</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
