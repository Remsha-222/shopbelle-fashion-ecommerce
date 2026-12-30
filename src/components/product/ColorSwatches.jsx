import styles from './ColorSwatches.module.css'

export default function ColorSwatches({ colors, value, onChange, size = 'md', name = 'colour' }) {
  return (
    <div className={`${styles.swatches} ${styles[size]}`} role="radiogroup" aria-label={`Choose ${name}`}>
      {colors.map((color) => {
        const selected = color.name === value
        return (
          <button
            key={color.name}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={color.name}
            title={color.name}
            className={`${styles.swatch} ${selected ? styles.selected : ''}`}
            style={{ '--swatch': color.hex }}
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              onChange(color.name)
            }}
          />
        )
      })}
    </div>
  )
}
