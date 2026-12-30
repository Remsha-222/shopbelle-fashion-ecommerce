import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'
import { cartReducer, getItemCount, getShipping, getSubtotal } from '../utils/cart'
import { readStorage, writeStorage } from '../hooks/useLocalStorage'

const CART_KEY = 'shopbelle.cart.v1'
const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], () => readStorage(CART_KEY, []))

  useEffect(() => {
    writeStorage(CART_KEY, items)
  }, [items])

  const addToCart = useCallback((payload) => dispatch({ type: 'add', payload }), [])
  const setQuantity = useCallback(
    (lineId, quantity) => dispatch({ type: 'update', payload: { lineId, quantity } }),
    [],
  )
  const removeFromCart = useCallback((lineId) => dispatch({ type: 'remove', payload: { lineId } }), [])
  const clearCart = useCallback(() => dispatch({ type: 'clear' }), [])

  const value = useMemo(() => {
    const subtotal = getSubtotal(items)
    const shipping = getShipping(subtotal)
    return {
      items,
      count: getItemCount(items),
      subtotal,
      shipping,
      total: subtotal + shipping,
      addToCart,
      setQuantity,
      removeFromCart,
      clearCart,
    }
  }, [items, addToCart, setQuantity, removeFromCart, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside <CartProvider>')
  return context
}
