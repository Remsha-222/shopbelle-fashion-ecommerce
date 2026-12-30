import { CloseIcon, SearchIcon } from '../ui/Icons'
import styles from './SearchInput.module.css'

export default function SearchInput({ value, onChange }) {
  return (
    <div className={styles.search}>
      <SearchIcon width={18} height={18} />
      <label htmlFor="shop-search" className="visually-hidden">
        Search products
      </label>
      <input
        id="shop-search"
        type="search"
        placeholder="Search by name, colour or style"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button type="button" onClick={() => onChange('')} aria-label="Clear search">
          <CloseIcon width={16} height={16} />
        </button>
      )}
    </div>
  )
}
