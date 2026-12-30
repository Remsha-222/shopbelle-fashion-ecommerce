import { Link } from 'react-router-dom'
import { footerColumns } from '../../data/site'
import { InstagramIcon, LeafIcon, ReturnIcon, TruckIcon } from '../ui/Icons'
import Logo from './Logo'
import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()

const perks = [
  { icon: TruckIcon, title: 'Free shipping over $250', text: 'Delivered in 2 to 4 working days' },
  { icon: ReturnIcon, title: '30-day returns', text: 'Simple, no-fuss exchanges' },
  { icon: LeafIcon, title: 'Considered materials', text: 'Natural fibres, small runs' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.perks}`}>
        {perks.map(({ icon: Icon, title, text }) => (
          <div key={title} className={styles.perk}>
            <Icon width={26} height={26} />
            <div>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          </div>
        ))}
      </div>

      <div className={`container ${styles.main}`}>
        <div className={styles.brand}>
          <Logo inverse />
          <p>
            A modern atelier for slow, considered wardrobes. Designed in small seasonal edits, made to be
            worn for years.
          </p>
          <a className={styles.social} href="#" aria-label="ShopBelle on Instagram (demo link)" onClick={(e) => e.preventDefault()}>
            <InstagramIcon /> @shopbelle.atelier
          </a>
        </div>
        {footerColumns.map((column) => (
          <div key={column.title} className={styles.column}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.wordmark} aria-hidden="true">
        Shop<em>Belle</em>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© {YEAR} ShopBelle. A fictional boutique built as a React portfolio project.</p>
        <p>Frontend demo only. No real orders or payments are processed.</p>
      </div>
    </footer>
  )
}
