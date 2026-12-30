import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/product/ProductGrid'
import ActiveFilters from '../components/shop/ActiveFilters'
import FilterPanel from '../components/shop/FilterPanel'
import SearchInput from '../components/shop/SearchInput'
import SortSelect from '../components/shop/SortSelect'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import { FilterIcon, SearchIcon } from '../components/ui/Icons'
import PageHeader from '../components/ui/PageHeader'
import { PRICE_LIMITS, categories } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useProducts } from '../hooks/useProducts'
import { filterProducts, getVisibleProducts, SORT_OPTIONS } from '../utils/filters'
import { formatPrice, pluralise } from '../utils/format'
import styles from './ShopPage.module.css'

/**
 * Filters live in the URL (?category=dresses&q=silk&sort=price-asc&min=50&max=200)
 * so results can be bookmarked, shared and survive a refresh.
 */
function readFilters(params) {
  const validSort = SORT_OPTIONS.some((o) => o.value === params.get('sort'))
  return {
    categories: params.get('category')?.split(',').filter(Boolean) ?? [],
    query: params.get('q') ?? '',
    sort: validSort ? params.get('sort') : 'featured',
    minPrice: Number(params.get('min')) || PRICE_LIMITS.min,
    maxPrice: Number(params.get('max')) || PRICE_LIMITS.max,
  }
}

export default function ShopPage() {
  const [params, setParams] = useSearchParams()
  const [panelOpen, setPanelOpen] = useState(false)
  const { products, loading } = useProducts()
  const filters = useMemo(() => readFilters(params), [params])

  const update = (changes) => {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) {
      if (value === '' || value === null || value === undefined) next.delete(key)
      else next.set(key, value)
    }
    setParams(next, { replace: true })
  }

  const visible = useMemo(() => getVisibleProducts(products, filters, filters.sort), [products, filters])

  // Counts per category reflect the current search and price filters.
  const counts = useMemo(() => {
    const base = filterProducts(products, { ...filters, categories: [] })
    return Object.fromEntries(categories.map((c) => [c.id, base.filter((p) => p.category === c.id).length]))
  }, [products, filters])

  const toggleCategory = (id) => {
    const set = filters.categories.includes(id)
      ? filters.categories.filter((c) => c !== id)
      : [...filters.categories, id]
    update({ category: set.join(',') })
  }

  const priceActive = filters.minPrice > PRICE_LIMITS.min || filters.maxPrice < PRICE_LIMITS.max
  const resetAll = () => setParams(filters.sort !== 'featured' ? { sort: filters.sort } : {}, { replace: true })

  const chips = [
    ...filters.categories.map((id) => ({
      key: id,
      label: categories.find((c) => c.id === id)?.label ?? id,
      onRemove: () => toggleCategory(id),
    })),
    ...(filters.query ? [{ key: 'q', label: `“${filters.query}”`, onRemove: () => update({ q: '' }) }] : []),
    ...(priceActive
      ? [
          {
            key: 'price',
            label: `${formatPrice(filters.minPrice)} to ${formatPrice(filters.maxPrice)}`,
            onRemove: () => update({ min: '', max: '' }),
          },
        ]
      : []),
  ]

  const activeCategory = filters.categories.length === 1 ? categories.find((c) => c.id === filters.categories[0]) : null
  useDocumentTitle(activeCategory ? activeCategory.label : 'Shop')

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Shop', to: activeCategory ? '/shop' : undefined }, ...(activeCategory ? [{ label: activeCategory.label }] : [])]}
        eyebrow="The Winter Atelier edit"
        title={
          activeCategory ? (
            <>
              {activeCategory.label.split(' ')[0]} <em>{activeCategory.label.split(' ').slice(1).join(' ')}</em>
            </>
          ) : (
            <>
              Shop <em>everything</em>
            </>
          )
        }
      />

      <div className={`container ${styles.layout}`}>
        <FilterPanel
          selected={filters.categories}
          onToggleCategory={toggleCategory}
          price={{ min: filters.minPrice, max: filters.maxPrice }}
          priceLimits={PRICE_LIMITS}
          onPriceChange={({ min, max }) =>
            update({ min: min > PRICE_LIMITS.min ? min : '', max: max < PRICE_LIMITS.max ? max : '' })
          }
          counts={counts}
          onReset={resetAll}
          open={panelOpen}
          onClose={() => setPanelOpen(false)}
          resultCount={visible.length}
        />

        <section aria-labelledby="results-heading">
          <div className={styles.toolbar}>
            <SearchInput value={filters.query} onChange={(q) => update({ q })} />
            <div className={styles.toolbarEnd}>
              <button type="button" className={styles.filterButton} onClick={() => setPanelOpen(true)}>
                <FilterIcon width={18} height={18} /> Filters
                {chips.length > 0 && <span>{chips.length}</span>}
              </button>
              <SortSelect value={filters.sort} onChange={(sort) => update({ sort: sort === 'featured' ? '' : sort })} />
            </div>
          </div>

          <h2 id="results-heading" className={styles.count} aria-live="polite">
            {loading ? 'Loading the collection…' : `Showing ${pluralise(visible.length, 'piece')}`}
          </h2>

          <ActiveFilters chips={chips} onClear={resetAll} />

          {!loading && visible.length === 0 ? (
            <EmptyState
              icon={<SearchIcon width={28} height={28} />}
              title="Nothing matches just yet"
              text="Try a different search, widen the price range or clear a filter to see more of the edit."
              action={<Button onClick={resetAll}>Clear all filters</Button>}
            />
          ) : (
            <ProductGrid products={visible} loading={loading} columns={3} skeletons={6} />
          )}
        </section>
      </div>
    </>
  )
}
