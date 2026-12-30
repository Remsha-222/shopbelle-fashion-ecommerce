import styles from './FormField.module.css'

/** Label + input/textarea/select with an accessible error message. */
export default function FormField({ id, label, error, hint, as = 'input', children, className = '', ...props }) {
  const Control = as
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined

  return (
    <div className={`${styles.field} ${error ? styles.invalid : ''} ${className}`}>
      <label htmlFor={id}>{label}</label>
      <Control id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props}>
        {children}
      </Control>
      {hint && !error && (
        <small id={`${id}-hint`} className={styles.hint}>
          {hint}
        </small>
      )}
      {error && (
        <small id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </small>
      )}
    </div>
  )
}
