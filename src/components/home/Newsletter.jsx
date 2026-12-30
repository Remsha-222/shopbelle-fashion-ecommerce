import { useState } from 'react'
import { validate, validators } from '../../utils/validation'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { CheckIcon } from '../ui/Icons'
import styles from './Newsletter.module.css'

const schema = { email: [validators.email()] }

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle') // idle | submitting | done

  const handleSubmit = (event) => {
    event.preventDefault()
    const errors = validate({ email }, schema)
    if (errors.email) {
      setError(errors.email)
      return
    }
    setError('')
    setStatus('submitting')
    // Demo only: nothing is sent anywhere.
    setTimeout(() => setStatus('done'), 700)
  }

  return (
    <section className="container" aria-labelledby="newsletter-title">
      <Reveal className={styles.card}>
        <div className={styles.copy}>
          <span className="eyebrow">The ShopBelle letter</span>
          <h2 id="newsletter-title">
            First looks, <em>quiet</em> sales and studio notes.
          </h2>
          <p>One thoughtful email a fortnight. Unsubscribe any time.</p>
        </div>

        {status === 'done' ? (
          <div className={styles.success} role="status">
            <span>
              <CheckIcon />
            </span>
            <div>
              <strong>You&apos;re on the list.</strong>
              <p>This is a demo, so no email was stored or sent.</p>
            </div>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <label htmlFor="newsletter-email" className="visually-hidden">
              Email address
            </label>
            <div className={`${styles.field} ${error ? styles.invalid : ''}`}>
              <input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'newsletter-error' : undefined}
              />
              <Button type="submit" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Joining…' : 'Subscribe'}
              </Button>
            </div>
            {error && (
              <p id="newsletter-error" className={styles.error} role="alert">
                {error}
              </p>
            )}
          </form>
        )}
      </Reveal>
    </section>
  )
}
