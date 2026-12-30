import { useEffect, useState } from 'react'
import { products as localProducts } from '../data/products'

/**
 * Loads the catalogue. Today it reads the local data file after a short,
 * simulated delay so the loading skeletons can be seen. Swapping in a public
 * product API later only means changing this one hook.
 */
export function useProducts({ delay = 450 } = {}) {
  const [state, setState] = useState({ products: [], loading: true, error: null })

  useEffect(() => {
    const timer = setTimeout(() => {
      setState({ products: localProducts, loading: false, error: null })
    }, delay)
    return () => clearTimeout(timer)
  }, [delay])

  return state
}
