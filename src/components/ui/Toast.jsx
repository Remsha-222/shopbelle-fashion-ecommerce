import { Link } from 'react-router-dom'
import { CheckIcon, CloseIcon } from './Icons'
import styles from './Toast.module.css'

export default function Toast({ toast, onDismiss }) {
  return (
    <div className={styles.region} role="status" aria-live="polite">
      {toast && (
        <div key={toast.id} className={styles.toast}>
          <span className={styles.icon}>
            <CheckIcon width={16} height={16} />
          </span>
          <p>{toast.message}</p>
          {toast.action && (
            <Link to={toast.action.to} className={styles.action} onClick={onDismiss}>
              {toast.action.label}
            </Link>
          )}
          <button type="button" className={styles.close} onClick={onDismiss} aria-label="Dismiss notification">
            <CloseIcon width={16} height={16} />
          </button>
        </div>
      )}
    </div>
  )
}
