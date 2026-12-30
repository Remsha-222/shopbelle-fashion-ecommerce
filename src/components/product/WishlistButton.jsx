import { useWishlist } from '../../context/WishlistContext'
import { useToast } from '../../context/ToastContext'
import { HeartIcon } from '../ui/Icons'
import styles from './WishlistButton.module.css'

export default function WishlistButton({ product, variant = 'floating' }) {
  const wishlist = useWishlist()
  const { notify } = useToast()
  const active = wishlist.has(product.id)

  const handleClick = (event) => {
    event.preventDefault()
    event.stopPropagation()
    wishlist.toggle(product.id)
    notify(active ? `Removed ${product.name} from your wishlist` : `Saved ${product.name} to your wishlist`, {
      action: active ? undefined : { to: '/wishlist', label: 'View' },
    })
  }

  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]} ${active ? styles.active : ''}`}
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
    >
      <HeartIcon filled={active} width={18} height={18} />
      {variant === 'inline' && <span>{active ? 'Saved' : 'Save'}</span>}
    </button>
  )
}
