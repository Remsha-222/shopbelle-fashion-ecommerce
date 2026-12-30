import { useState } from 'react'
import Button from '../components/ui/Button'
import FormField from '../components/ui/FormField'
import { CheckIcon, MailIcon, PinIcon, ReturnIcon } from '../components/ui/Icons'
import PageHeader from '../components/ui/PageHeader'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { validate, validators } from '../utils/validation'
import styles from './ContactPage.module.css'

const initialValues = { name: '', email: '', topic: 'Order question', message: '' }

const schema = {
  name: [validators.required('Name')],
  email: [validators.email()],
  message: [validators.required('Message'), validators.minLength('Message', 20)],
}

const faqs = [
  { q: 'How long does delivery take?', a: 'Standard delivery takes 3 to 5 working days. Express arrives in 1 to 2.' },
  { q: 'What is your returns policy?', a: 'Unworn pieces with tags can be returned free of charge within 30 days.' },
  { q: 'How do your sizes run?', a: 'True to size with a relaxed fit. If you are between sizes, size down for a neater line.' },
]

export default function ContactPage() {
  useDocumentTitle('Contact')
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values, schema)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus()
      return
    }
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 800)
  }

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Contact' }]}
        eyebrow="Client care"
        title={
          <>
            We&apos;d love to <em>hear from you</em>
          </>
        }
        intro="Questions about sizing, an order or a piece you have your eye on? Send us a note."
      />
      <div className={`container ${styles.layout}`}>
        <div className={styles.formCard}>
          {status === 'sent' ? (
            <div className={styles.sent} role="status">
              <span>
                <CheckIcon width={30} height={30} />
              </span>
              <h2>Message received</h2>
              <p>Thanks, {values.name.split(' ')[0]}. This is a demo form, so nothing was actually sent.</p>
              <Button
                variant="secondary"
                onClick={() => {
                  setValues(initialValues)
                  setStatus('idle')
                }}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.row}>
                <FormField id="name" label="Name" value={values.name} onChange={handleChange} error={errors.name} autoComplete="name" />
                <FormField id="email" label="Email" type="email" value={values.email} onChange={handleChange} error={errors.email} autoComplete="email" />
              </div>
              <FormField id="topic" label="Topic" as="select" value={values.topic} onChange={handleChange}>
                <option>Order question</option>
                <option>Sizing advice</option>
                <option>Returns & exchanges</option>
                <option>Press & partnerships</option>
              </FormField>
              <FormField
                id="message"
                label="Message"
                as="textarea"
                value={values.message}
                onChange={handleChange}
                error={errors.message}
                hint="At least 20 characters."
              />
              <Button type="submit" size="lg" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </Button>
            </form>
          )}
        </div>

        <aside className={styles.aside}>
          <div className={styles.info}>
            <PinIcon />
            <div>
              <strong>The Atelier</strong>
              <p>14 Linden Row, Old Town (fictional address)</p>
            </div>
          </div>
          <div className={styles.info}>
            <MailIcon />
            <div>
              <strong>Email</strong>
              <p>care@shopbelle.example</p>
            </div>
          </div>
          <div className={styles.info}>
            <ReturnIcon />
            <div>
              <strong>Hours</strong>
              <p>Mon to Fri, 9:00 to 18:00</p>
            </div>
          </div>

          <div className={styles.faqs}>
            <h2>Quick answers</h2>
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </aside>
      </div>
    </>
  )
}
