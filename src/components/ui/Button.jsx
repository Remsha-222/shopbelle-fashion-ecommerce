import { Link } from 'react-router-dom'
import styles from './Button.module.css'

/**
 * One button for every call to action. Renders a router <Link> when `to`
 * is provided, otherwise a native <button>.
 */
export default function Button({
  to,
  variant = 'primary',
  size = 'md',
  block = false,
  className = '',
  children,
  ...rest
}) {
  const classes = [styles.button, styles[variant], styles[size], block ? styles.block : '', className]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        <span className={styles.label}>{children}</span>
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      <span className={styles.label}>{children}</span>
    </button>
  )
}
