import { useEffect, useState } from 'react'
import { announcements } from '../../data/site'
import styles from './AnnouncementBar.module.css'

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % announcements.length), 4200)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className={styles.bar} aria-label="Store announcements">
      <p key={index} className={styles.message} aria-live="polite">
        {announcements[index]}
      </p>
    </div>
  )
}
