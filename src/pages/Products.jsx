import { useSearchParams } from 'react-router'
import { getProducts, PAGE_SIZE } from '../api/productsService'
import ProductCard from '../components/ProductCard'
import { useFetch } from '../hooks/useFetch'
import { Alert, Grid, Pagination, Spinner } from '../ui'
import NoResults from '../components/NoResults'

function Products() {
    const [searchParams, setSearchParams] = useSearchParams()
  const { data, loading, error } = useFetch(getProducts, searchParams.toString())

  const query = searchParams.get('q')?.trim()
    function goToPage(page) {
    const next = new URLSearchParams(searchParams)
    next.set('page', page)
    setSearchParams(next)
  }
  if (loading) return <Spinner />
  if (error) return <Alert>We couldn’t load the products. Please try again.</Alert>
    if (data.products.length === 0) return <NoResults query={query} />

  const first = (data.page - 1) * PAGE_SIZE + 1
  const last = first + data.products.length - 1

  return (
    <>
            <h1>{query ? `Results for “${query}”` : 'All Products'}</h1>
      <p>
        Showing {first}-{last} of {data.total} results
      </p>
      <Grid>
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Grid>
            <Pagination
        page={data.page}
        totalPages={Math.ceil(data.total / PAGE_SIZE)}
        onChange={goToPage}
      />
    </>
  )
}

export default Products