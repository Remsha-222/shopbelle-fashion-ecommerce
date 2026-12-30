import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { useWishlist } from '../../context/WishlistContext'
import { categories } from '../../data/products'
import { navLinks } from '../../data/site'
import { CloseIcon, HeartIcon } from '../ui/Icons'
import Logo from './Logo'
import styles from './MobileMenu.module.css'

export default function MobileMenu({ open, onClose }) {
  const wishlist = useWishlist()

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <div className={`${styles.wrapper} ${open ? styles.open : ''}`} aria-hidden={!open}>
      <div className={styles.backdrop} onClick={onClose} />
      <aside
        id="mobile-menu"
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={open ? undefined : ''}
      >
        <div className={styles.top}>
          <Logo />
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>
        <nav className={styles.links} aria-label="Mobile">
          {navLinks.map((link, i) => (
            <NavLink key={link.label} to={link.to} style={{ '--i': i }} className={styles.link}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className={styles.categories}>
          <span className="eyebrow">Shop by category</span>
          <div className={styles.chips}>
            {categories.map((category) => (
              <NavLink key={category.id} to={`/shop?category=${category.id}`} className={styles.chip}>
                {category.label}
              </NavLink>
            ))}
          </div>
        </div>
        <NavLink to="/wishlist" className={styles.wishlist}>
          <HeartIcon /> Wishlist ({wishlist.count})
        </NavLink>
      </aside>
    </div>
  )
}
