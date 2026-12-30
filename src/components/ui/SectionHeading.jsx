import Reveal from './Reveal'
import styles from './SectionHeading.module.css'

export default function SectionHeading({ eyebrow, title, intro, action, align = 'left' }) {
  return (
    <Reveal className={`${styles.heading} ${styles[align]}`}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className={styles.title}>{title}</h2>
        {intro && <p className={styles.intro}>{intro}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </Reveal>
  )
}
