import { Link } from 'react-router-dom'
import GarmentArt from '../components/product/GarmentArt'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { ArrowIcon, BagIcon, TrashIcon } from '../components/ui/Icons'
import PageHeader from '../components/ui/PageHeader'
import QuantityStepper from '../components/ui/QuantityStepper'
import { useCart } from '../context/CartContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { FREE_SHIPPING_THRESHOLD } from '../utils/cart'
import { formatPrice, pluralise } from '../utils/format'
import styles from './CartPage.module.css'

export default function CartPage() {
  useDocumentTitle('Your bag')
  const { items, count, subtotal, shipping, total, setQuantity, removeFromCart } = useCart()
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0)
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)

  if (items.length === 0) {
    return (
      <>
        <PageHeader crumbs={[{ label: 'Bag' }]} title={<>Your <em>bag</em></>} />
        <div className="container">
          <EmptyState
            icon={<BagIcon width={30} height={30} />}
            title="Your bag is empty"
            text="Nothing here yet. Explore the Winter Atelier edit and add a few favourites."
            action={
              <Button to="/shop" size="lg">
                Start shopping <ArrowIcon width={18} height={18} />
              </Button>
            }
          />
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader crumbs={[{ label: 'Bag' }]} title={<>Your <em>bag</em></>} intro={pluralise(count, 'item')} />
      <div className={`container ${styles.layout}`}>
        <section aria-label="Items in your bag">
          <ul className={styles.list}>
            {items.map((item, i) => (
              <li key={item.lineId} className={styles.item} style={{ '--i': i }}>
                <Link to={`/product/${item.slug}`} className={styles.thumb} aria-label={`View ${item.name}`}>
                  <GarmentArt garment={item.garment} color={item.colorHex} backdrop={item.backdrop} animate={false} label={item.name} />
                </Link>
                <div className={styles.itemInfo}>
                  <div className={styles.itemTop}>
                    <div>
                      <h2 className={styles.itemName}>
                        <Link to={`/product/${item.slug}`}>{item.name}</Link>
                      </h2>
                      <p className={styles.variant}>
                        <span className={styles.dot} style={{ background: item.colorHex }} aria-hidden="true" />
                        {item.color} · {item.size === 'One size' ? item.size : `Size ${item.size}`}
                      </p>
                    </div>
                    <p className={styles.lineTotal}>{formatPrice(item.price * item.quantity)}</p>
                  </div>
                  <div className={styles.itemBottom}>
                    <QuantityStepper
                      size="sm"
                      value={item.quantity}
                      onChange={(q) => setQuantity(item.lineId, q)}
                      label={`Quantity for ${item.name}`}
                    />
                    <span className={styles.unit}>{formatPrice(item.price)} each</span>
                    <button type="button" className={styles.remove} onClick={() => removeFromCart(item.lineId)}>
                      <TrashIcon width={16} height={16} /> Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/shop" className={styles.continue}>
            ← Continue shopping
          </Link>
        </section>

        <aside className={styles.summary} aria-labelledby="summary-title">
          <h2 id="summary-title">Order summary</h2>

          <div className={styles.shippingMeter}>
            <p>
              {remaining > 0 ? (
                <>
                  You are <strong>{formatPrice(remaining)}</strong> away from free shipping.
                </>
              ) : (
                <>You&apos;ve unlocked <strong>free shipping</strong>.</>
              )}
            </p>
            <span className={styles.meter} aria-hidden="true">
              <span style={{ width: `${progress}%` }} />
            </span>
          </div>

          <dl className={styles.totals}>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
            </div>
            <div className={styles.grand}>
              <dt>Estimated total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <Button to="/checkout" size="lg" block>
            Continue to checkout <ArrowIcon width={18} height={18} />
          </Button>
          <p className={styles.note}>Demo store: checkout is a mock form and no payment is taken.</p>
        </aside>
      </div>
    </>
  )
}
