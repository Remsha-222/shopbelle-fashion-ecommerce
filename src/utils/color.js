/** Mix a hex colour with black (amount < 0) or white (amount > 0). */
export function shade(hex, amount) {
  const value = hex.replace('#', '')
  const num = parseInt(value.length === 3 ? value.replace(/./g, '$&$&') : value, 16)
  const target = amount < 0 ? 0 : 255
  const p = Math.abs(amount)
  const channel = (shift) => {
    const c = (num >> shift) & 255
    return Math.round((target - c) * p + c)
  }
  return `#${[16, 8, 0].map((s) => channel(s).toString(16).padStart(2, '0')).join('')}`
}

/** Rough perceived lightness, used to pick readable ink on a swatch. */
export function isLight(hex) {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = (num >> 16) & 255
  const g = (num >> 8) & 255
  const b = num & 255
  return (r * 299 + g * 587 + b * 114) / 1000 > 160
}
