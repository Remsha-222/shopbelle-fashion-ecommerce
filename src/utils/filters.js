/**
 * Pure product filtering and sorting used by the Shop page.
 */

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
  { value: 'name', label: 'Name: A to Z' },
]

export function normalise(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
}

export function matchesSearch(product, query) {
  const q = normalise(query)
  if (!q) return true
  const haystack = normalise(
    [product.name, product.category, product.description, ...product.colors.map((c) => c.name)].join(' '),
  )
  return q.split(/\s+/).every((word) => haystack.includes(word))
}

export function filterProducts(products, { categories = [], minPrice = 0, maxPrice = Infinity, query = '' } = {}) {
  return products.filter(
    (product) =>
      (categories.length === 0 || categories.includes(product.category)) &&
      product.price >= minPrice &&
      product.price <= maxPrice &&
      matchesSearch(product, query),
  )
}

export function sortProducts(products, sortBy = 'featured') {
  const list = [...products]
  switch (sortBy) {
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price)
    case 'newest':
      return list.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt))
    case 'rating':
      return list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    case 'name':
      return list.sort((a, b) => a.name.localeCompare(b.name))
    default:
      return list
  }
}

export function getVisibleProducts(products, filters, sortBy) {
  return sortProducts(filterProducts(products, filters), sortBy)
}
