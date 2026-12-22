import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { getBrands, getProducts, PAGE_SIZE } from '../api/productsService'
import FilterSidebar from '../components/FilterSidebar'
import NoResults from '../components/NoResults'
import ProductCard from '../components/ProductCard'
import { useFetch } from '../hooks/useFetch'
import { Alert, Button, Grid, Pagination, Select, SidePanel, Spinner } from '../ui'
import styles from './Products.module.css'

const sortOptions = [
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'title', label: 'Title: A to Z' },
]

function getRange({ products, total, page }) {
  const first = (page - 1) * PAGE_SIZE + 1
  return `Showing ${first}-${first + products.length - 1} of ${total} results`
}

function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const { data, loading, error } = useFetch(getProducts, searchParams.toString())
  const { data: brands } = useFetch(getBrands, searchParams.get('category') ?? '')

  const query = searchParams.get('q')?.trim()
  const sort = searchParams.get('sort') ?? 'newest'
  const isEmpty = data?.products.length === 0

  // Any change goes back to page 1, unless the change is the page itself
  function setParam(name, value) {
    const next = new URLSearchParams(searchParams)
    next.delete('page')
    if (value) next.set(name, value)
    else next.delete(name)
    setSearchParams(next)
  }

  function clearFilters() {
    const next = new URLSearchParams(searchParams)
    for (const name of ['category', 'maxPrice', 'rating', 'brand', 'page']) next.delete(name)
    setSearchParams(next)
  }

  const filters = (
    <FilterSidebar
      category={searchParams.get('category') ?? ''}
      maxPrice={searchParams.get('maxPrice')}
      rating={searchParams.get('rating')}
      brand={searchParams.get('brand') ?? ''}
      brands={brands ?? []}
      onChange={setParam}
      onClear={clearFilters}
    />
  )

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar} aria-label="Filters">
        {filters}
      </aside>

      <div>
        <div className={styles.filtersButton}>
          <Button variant="outline" onClick={() => setFiltersOpen(true)}>
            Filters
          </Button>
        </div>

        {isEmpty && <NoResults query={query} />}

        {!isEmpty && (
          <div className={styles.header}>
            <div>
              <h1>{query ? `Results for “${query}”` : 'All Products'}</h1>
              <p role="status">{data ? getRange(data) : loading && 'Loading…'}</p>
            </div>
            <Select
              label="Sort by:"
              value={sort}
              onChange={(value) => setParam('sort', value)}
              options={sortOptions}
            />
          </div>
        )}

        {loading && <Spinner />}
        {error && <Alert>We couldn’t load the products. Please try again.</Alert>}
        {data && !isEmpty && (
          <>
            <Grid>
              {data.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </Grid>
            <Pagination
              page={data.page}
              totalPages={Math.ceil(data.total / PAGE_SIZE)}
              onChange={(page) => setParam('page', page)}
            />
          </>
        )}
      </div>

      <SidePanel show={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filters">
        {filters}
        <Button className={styles.showResults} onClick={() => setFiltersOpen(false)}>
          {data ? `Show ${data.total} results` : 'Show results'}
        </Button>
      </SidePanel>
    </div>
  )
}

export default Products