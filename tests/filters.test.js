import { describe, expect, it } from 'vitest'
import { products } from '../src/data/products'
import { filterProducts, getVisibleProducts, matchesSearch, sortProducts } from '../src/utils/filters'

describe('filter logic', () => {
  it('returns everything with no filters', () => {
    expect(filterProducts(products)).toHaveLength(products.length)
  })

  it('filters by one or more categories', () => {
    const dresses = filterProducts(products, { categories: ['dresses'] })
    expect(dresses.length).toBeGreaterThan(0)
    expect(dresses.every((p) => p.category === 'dresses')).toBe(true)

    const mixed = filterProducts(products, { categories: ['dresses', 'knitwear'] })
    expect(new Set(mixed.map((p) => p.category))).toEqual(new Set(['dresses', 'knitwear']))
  })

  it('filters by price range (inclusive)', () => {
    const result = filterProducts(products, { minPrice: 100, maxPrice: 150 })
    expect(result.every((p) => p.price >= 100 && p.price <= 150)).toBe(true)
    expect(result.some((p) => p.price === 145)).toBe(true)
  })

  it('searches names, colours and descriptions, ignoring case and accents', () => {
    expect(matchesSearch(products.find((p) => p.name.startsWith('Inès')), 'ines')).toBe(true)
    const sage = filterProducts(products, { query: 'SAGE' })
    expect(sage.every((p) => p.colors.some((c) => c.name === 'Sage') || /sage/i.test(p.description))).toBe(true)
    expect(filterProducts(products, { query: 'no-such-thing' })).toEqual([])
  })

  it('sorts by price both ways without mutating the input', () => {
    const copy = [...products]
    const asc = sortProducts(products, 'price-asc').map((p) => p.price)
    expect(asc).toEqual([...asc].sort((a, b) => a - b))
    const desc = sortProducts(products, 'price-desc').map((p) => p.price)
    expect(desc).toEqual([...desc].sort((a, b) => b - a))
    expect(products).toEqual(copy)
  })

  it('sorts by newest and name', () => {
    const newest = sortProducts(products, 'newest')
    expect(new Date(newest[0].addedAt) >= new Date(newest[1].addedAt)).toBe(true)
    const names = sortProducts(products, 'name').map((p) => p.name)
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)))
  })

  it('combines filters and sorting', () => {
    const result = getVisibleProducts(products, { categories: ['outerwear'], maxPrice: 300 }, 'price-asc')
    expect(result.map((p) => p.category)).toEqual(result.map(() => 'outerwear'))
    expect(result[0].price).toBeLessThanOrEqual(result.at(-1).price)
  })
})
