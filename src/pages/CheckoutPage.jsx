import { useState } from 'react'
import { Link } from 'react-router-dom'
import GarmentArt from '../components/product/GarmentArt'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import FormField from '../components/ui/FormField'
import { BagIcon, CheckIcon } from '../components/ui/Icons'
import PageHeader from '../components/ui/PageHeader'
import { useCart } from '../context/CartContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatPrice } from '../utils/format'
import { validate, validators } from '../utils/validation'
import styles from './CheckoutPage.module.css'

const initialValues = {
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  postcode: '',
  country: 'United States',
  phone: '',
  delivery: 'standard',
}

const schema = {
  email: [validators.email()],
  firstName: [validators.required('First name')],
  lastName: [validators.required('Last name')],
  address: [validators.required('Address'), validators.minLength('Address', 5)],
  city: [validators.required('City')],
  postcode: [validators.required('Postal code'), validators.postcode()],
  phone: [validators.phone()],
}

const deliveryOptions = [
  { id: 'standard', label: 'Standard', detail: '3 to 5 working days', price: null },
  { id: 'express', label: 'Express', detail: '1 to 2 working days', price: 18 },
]

export default function CheckoutPage() {
  useDocumentTitle('Checkout')
  const { items, subtotal, shipping, clearCart } = useCart()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [order, setOrder] = useState(null)

  const deliveryCost = values.delivery === 'express' ? 18 : shipping
  const total = subtotal + deliveryCost

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }))
  }

  const handleBlur = (event) => {
    const { name } = event.target
    if (!schema[name]) return
    const fieldErrors = validate({ [name]: values[name] }, { [name]: schema[name] })
    setErrors((e) => ({ ...e, [name]: fieldErrors[name] ?? '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values, schema)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus()
      return
    }
    setStatus('submitting')
    setTimeout(() => {
      setOrder({ number: `SB-${Math.floor(100000 + Math.random() * 900000)}`, total, name: values.firstName })
      clearCart()
      setStatus('done')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 900)
  }

  if (status === 'done' && order) {
    return (
      <div className={`container ${styles.confirmation}`}>
        <div className={styles.confirmIcon}>
          <CheckIcon width={34} height={34} />
        </div>
        <span className="eyebrow">Demo order {order.number}</span>
        <h1>
          Thank you, <em>{order.name}</em>.
        </h1>
        <p>
          Your demo order for {formatPrice(order.total)} has been &ldquo;placed&rdquo;. This is a portfolio
          store, so nothing was charged, saved or shipped.
        </p>
        <Button to="/shop" size="lg">
          Keep browsing
        </Button>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <>
        <PageHeader crumbs={[{ label: 'Checkout' }]} title="Checkout" />
        <div className="container">
          <EmptyState
            icon={<BagIcon width={30} height={30} />}
            title="There is nothing to check out"
            text="Your bag is empty. Add a piece or two first."
            action={<Button to="/shop">Go to the shop</Button>}
          />
        </div>
      </>
    )
  }

  const field = (id, label, props = {}) => (
    <FormField id={id} label={label} value={values[id]} onChange={handleChange} onBlur={handleBlur} error={errors[id]} {...props} />
  )

  return (
    <>
      <PageHeader crumbs={[{ label: 'Bag', to: '/cart' }, { label: 'Checkout' }]} title={<>Check<em>out</em></>} />
      <div className={`container ${styles.layout}`}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>
              <span>1</span> Contact
            </legend>
            {field('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}
          </fieldset>

          <fieldset>
            <legend>
              <span>2</span> Shipping address
            </legend>
            <div className={styles.row}>
              {field('firstName', 'First name', { autoComplete: 'given-name' })}
              {field('lastName', 'Last name', { autoComplete: 'family-name' })}
            </div>
            {field('address', 'Address', { autoComplete: 'street-address' })}
            <div className={styles.row}>
              {field('city', 'City', { autoComplete: 'address-level2' })}
              {field('postcode', 'Postal code', { autoComplete: 'postal-code' })}
            </div>
            <div className={styles.row}>
              {field('country', 'Country', {
                as: 'select',
                autoComplete: 'country-name',
                children: ['United States', 'United Kingdom', 'Canada', 'Australia', 'Pakistan', 'United Arab Emirates'].map((c) => (
                  <option key={c}>{c}</option>
                )),
              })}
              {field('phone', 'Phone (optional)', { type: 'tel', autoComplete: 'tel' })}
            </div>
          </fieldset>

          <fieldset>
            <legend>
              <span>3</span> Delivery
            </legend>
            <div className={styles.delivery}>
              {deliveryOptions.map((option) => (
                <label key={option.id} className={`${styles.deliveryOption} ${values.delivery === option.id ? styles.selected : ''}`}>
                  <input type="radio" name="delivery" value={option.id} checked={values.delivery === option.id} onChange={handleChange} />
                  <span>
                    <strong>{option.label}</strong>
                    <small>{option.detail}</small>
                  </span>
                  <b>{option.price ? formatPrice(option.price) : shipping === 0 ? 'Free' : formatPrice(shipping)}</b>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>
              <span>4</span> Payment
            </legend>
            <div className={styles.paymentNotice}>
              <strong>No payment details needed.</strong>
              <p>
                ShopBelle is a frontend portfolio demo. There is no payment provider connected, so this form
                never asks for or stores card details. Placing the order simply shows a confirmation.
              </p>
            </div>
          </fieldset>

          <Button type="submit" size="lg" block disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Placing demo order…' : `Place demo order · ${formatPrice(total)}`}
          </Button>
        </form>

        <aside className={styles.summary} aria-labelledby="checkout-summary">
          <h2 id="checkout-summary">In your bag</h2>
          <ul>
            {items.map((item) => (
              <li key={item.lineId}>
                <div className={styles.summaryThumb}>
                  <GarmentArt garment={item.garment} color={item.colorHex} backdrop={item.backdrop} animate={false} label={item.name} />
                  <span>{item.quantity}</span>
                </div>
                <div>
                  <strong>{item.name}</strong>
                  <small>
                    {item.color} · {item.size}
                  </small>
                </div>
                <b>{formatPrice(item.price * item.quantity)}</b>
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>{deliveryCost === 0 ? 'Free' : formatPrice(deliveryCost)}</dd>
            </div>
            <div className={styles.total}>
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          <Link to="/cart" className={styles.edit}>
            Edit bag
          </Link>
        </aside>
      </div>
    </>
  )
}
