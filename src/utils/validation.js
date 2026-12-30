/**
 * Lightweight validation for the demo forms (newsletter, contact, checkout).
 * Each validator returns an error message, or an empty string when valid.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const validators = {
  required: (label) => (value) => (String(value ?? '').trim() ? '' : `${label} is required.`),
  email: () => (value) =>
    !String(value ?? '').trim()
      ? 'Email is required.'
      : EMAIL_PATTERN.test(String(value).trim())
        ? ''
        : 'Enter a valid email address, like name@example.com.',
  minLength: (label, length) => (value) =>
    String(value ?? '').trim().length >= length ? '' : `${label} must be at least ${length} characters.`,
  postcode: () => (value) =>
    /^[A-Za-z0-9 -]{3,10}$/.test(String(value ?? '').trim()) ? '' : 'Enter a valid postal code.',
  phone: () => (value) =>
    !String(value ?? '').trim() || /^[+\d][\d\s()-]{6,}$/.test(String(value).trim())
      ? ''
      : 'Enter a valid phone number.',
}

export function validate(values, schema) {
  const errors = {}
  for (const [field, rules] of Object.entries(schema)) {
    for (const rule of rules) {
      const message = rule(values[field])
      if (message) {
        errors[field] = message
        break
      }
    }
  }
  return errors
}
