import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { navLinks } from '../../data/site'
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from '../ui/Icons'
import Logo from './Logo'
import MobileMenu from './MobileMenu'
import styles from './Header.module.css'

export default function Header() {
  const { count } = useCart()
  const wishlist = useWishlist()
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [bump, setBump] = useState(false)
  const previousCount = useRef(count)
  const searchInput = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close overlays whenever the route changes.
  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.search])

  // Animate the bag icon when something is added.
  useEffect(() => {
    if (count > previousCount.current) {
      setBump(true)
      const timer = setTimeout(() => setBump(false), 700)
      previousCount.current = count
      return () => clearTimeout(timer)
    }
    previousCount.current = count
    return undefined
  }, [count])

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus()
  }, [searchOpen])

  const submitSearch = (event) => {
    event.preventDefault()
    const q = query.trim()
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
    setQuery('')
  }

  const isActive = (to) => {
    const [path, search] = to.split('?')
    if (search) return location.pathname === path && location.search === `?${search}`
    if (path === '/shop') return location.pathname === '/shop' && !location.search.includes('category')
    return location.pathname === path
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <button
          type="button"
          className={`${styles.iconButton} ${styles.menuButton}`}
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <MenuIcon />
        </button>

        <Logo />

        <nav className={styles.nav} aria-label="Main">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={() => `${styles.navLink} ${isActive(link.to) ? styles.active : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => setSearchOpen((open) => !open)}
            aria-label={searchOpen ? 'Close search' : 'Search products'}
            aria-expanded={searchOpen}
          >
            {searchOpen ? <CloseIcon /> : <SearchIcon />}
          </button>
          <Link to="/wishlist" className={`${styles.iconButton} ${styles.hideSmall}`} aria-label={`Wishlist, ${wishlist.count} items`}>
            <HeartIcon />
            {wishlist.count > 0 && <span className={styles.count}>{wishlist.count}</span>}
          </Link>
          <Link to="/cart" className={`${styles.iconButton} ${bump ? styles.bump : ''}`} aria-label={`Shopping bag, ${count} items`}>
            <BagIcon />
            {count > 0 && <span className={styles.count}>{count}</span>}
          </Link>
        </div>
      </div>

      <div className={`${styles.searchPanel} ${searchOpen ? styles.searchOpen : ''}`} hidden={!searchOpen}>
        <form className="container" role="search" onSubmit={submitSearch}>
          <label htmlFor="site-search" className="visually-hidden">
            Search the store
          </label>
          <SearchIcon />
          <input
            ref={searchInput}
            id="site-search"
            type="search"
            placeholder="Search dresses, knitwear, colours…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
