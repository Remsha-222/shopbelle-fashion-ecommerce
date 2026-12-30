import { describe, expect, it } from 'vitest'
import { products } from '../src/data/products'
import {
  MAX_QUANTITY,
  addItem,
  cartReducer,
  getItemCount,
  getShipping,
  getSubtotal,
  removeItem,
  updateQuantity,
} from '../src/utils/cart'

const dress = products.find((p) => p.slug === 'sienna-wrap-midi-dress')
const bag = products.find((p) => p.slug === 'arden-top-handle-bag')

describe('cart logic', () => {
  it('adds a new line with colour, size and quantity', () => {
    const items = addItem([], { product: dress, color: 'Mocha', size: 'M', quantity: 2 })
    expect(items).toHaveLength(1)
    expect(items[0]).toMatchObject({ name: dress.name, color: 'Mocha', size: 'M', quantity: 2, colorHex: '#A47864' })
  })

  it('merges the same product, colour and size into one line', () => {
    let items = addItem([], { product: dress, color: 'Mocha', size: 'M' })
    items = addItem(items, { product: dress, color: 'Mocha', size: 'M', quantity: 2 })
    expect(items).toHaveLength(1)
    expect(items[0].quantity).toBe(3)
  })

  it('keeps different sizes or colours as separate lines', () => {
    let items = addItem([], { product: dress, color: 'Mocha', size: 'M' })
    items = addItem(items, { product: dress, color: 'Mocha', size: 'L' })
    items = addItem(items, { product: dress, color: 'Espresso', size: 'M' })
    expect(items).toHaveLength(3)
  })

  it('caps quantity at the maximum', () => {
    const items = addItem([], { product: dress, color: 'Mocha', size: 'M', quantity: 50 })
    expect(items[0].quantity).toBe(MAX_QUANTITY)
  })

  it('updates quantity and removes a line when it drops to zero', () => {
    const items = addItem([], { product: dress, color: 'Mocha', size: 'M' })
    const lineId = items[0].lineId
    expect(updateQuantity(items, lineId, 4)[0].quantity).toBe(4)
    expect(updateQuantity(items, lineId, 0)).toEqual([])
  })

  it('removes a line', () => {
    let items = addItem([], { product: dress, color: 'Mocha', size: 'M' })
    items = addItem(items, { product: bag, color: 'Cognac', size: 'One size' })
    expect(removeItem(items, items[0].lineId).map((i) => i.name)).toEqual([bag.name])
  })

  it('calculates count, subtotal and shipping', () => {
    let items = addItem([], { product: dress, color: 'Mocha', size: 'M', quantity: 2 })
    items = addItem(items, { product: bag, color: 'Cognac', size: 'One size' })
    expect(getItemCount(items)).toBe(3)
    expect(getSubtotal(items)).toBe(189 * 2 + 210)
    expect(getShipping(getSubtotal(items))).toBe(0)
    expect(getShipping(100)).toBe(12)
    expect(getShipping(0)).toBe(0)
  })

  it('does not mutate state in the reducer', () => {
    const state = Object.freeze([])
    const next = cartReducer(state, { type: 'add', payload: { product: dress, color: 'Mocha', size: 'S' } })
    expect(next).not.toBe(state)
    expect(cartReducer(next, { type: 'clear' })).toEqual([])
    expect(cartReducer(next, { type: 'unknown' })).toBe(next)
  })
})
