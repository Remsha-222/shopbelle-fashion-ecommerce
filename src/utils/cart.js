/**
 * Pure cart helpers. They never mutate state, which keeps the reducer
 * predictable and makes the logic easy to unit test.
 */

export const MAX_QUANTITY = 10

export function getLineId(productId, color, size) {
  return [productId, color, size].join('__')
}

export function clampQuantity(quantity) {
  const value = Math.floor(Number(quantity) || 0)
  return Math.min(Math.max(value, 1), MAX_QUANTITY)
}

export function addItem(items, { product, color, size, quantity = 1 }) {
  const lineId = getLineId(product.id, color, size)
  const existing = items.find((item) => item.lineId === lineId)

  if (existing) {
    return items.map((item) =>
      item.lineId === lineId ? { ...item, quantity: clampQuantity(item.quantity + quantity) } : item,
    )
  }

  return [
    ...items,
    {
      lineId,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      garment: product.garment,
      backdrop: product.backdrop,
      color,
      colorHex: product.colors.find((c) => c.name === color)?.hex ?? product.colors[0].hex,
      size,
      quantity: clampQuantity(quantity),
    },
  ]
}

export function updateQuantity(items, lineId, quantity) {
  if (Number(quantity) <= 0) return removeItem(items, lineId)
  return items.map((item) => (item.lineId === lineId ? { ...item, quantity: clampQuantity(quantity) } : item))
}

export function removeItem(items, lineId) {
  return items.filter((item) => item.lineId !== lineId)
}

export function getItemCount(items) {
  return items.reduce((total, item) => total + item.quantity, 0)
}

export function getSubtotal(items) {
  const cents = items.reduce((total, item) => total + Math.round(item.price * 100) * item.quantity, 0)
  return cents / 100
}

export const FREE_SHIPPING_THRESHOLD = 250
export const STANDARD_SHIPPING = 12

export function getShipping(subtotal) {
  if (subtotal === 0) return 0
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING
}

export function cartReducer(state, action) {
  switch (action.type) {
    case 'add':
      return addItem(state, action.payload)
    case 'update':
      return updateQuantity(state, action.payload.lineId, action.payload.quantity)
    case 'remove':
      return removeItem(state, action.payload.lineId)
    case 'clear':
      return []
    default:
      return state
  }
}
