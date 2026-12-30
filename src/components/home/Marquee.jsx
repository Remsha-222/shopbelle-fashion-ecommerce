import styles from './Marquee.module.css'

const words = ['Washed silk', 'Heavy knits', 'Soft tailoring', 'Natural fibres', 'Small runs', 'Made to last']

export default function Marquee() {
  const row = [...words, ...words]
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        {row.map((word, i) => (
          <span key={i}>
            {word} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}
