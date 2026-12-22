import { useSearchParams } from 'react-router'
import { getProducts, PAGE_SIZE } from '../api/productsService'
import NoResults from '../components/NoResults'
import ProductCard from '../components/ProductCard'
import { useFetch } from '../hooks/useFetch'
import { Alert, Grid, Pagination, Select, Spinner } from '../ui'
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
  const { data, loading, error } = useFetch(getProducts, searchParams.toString())

  const query = searchParams.get('q')?.trim()
  const sort = searchParams.get('sort') ?? 'newest'

  // Any change goes back to page 1, unless the change is the page itself
  function setParam(name, value) {
    const next = new URLSearchParams(searchParams)
    next.delete('page')
    next.set(name, value)
    setSearchParams(next)
  }

  if (data?.products.length === 0) return <NoResults query={query} />

  return (
    <>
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

      {loading && <Spinner />}
      {error && <Alert>We couldn’t load the products. Please try again.</Alert>}
      {data && (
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
    </>
  )
}

export default Products