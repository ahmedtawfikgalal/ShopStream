import { getProducts } from '../api/productsService'
import ProductCard from '../components/ProductCard'
import { useFetch } from '../hooks/useFetch'
import { Alert, Grid, Spinner } from '../ui'

function Products() {
  const { data, loading, error } = useFetch(getProducts)

  if (loading) return <Spinner />
  if (error) return <Alert>We couldn’t load the products. Please try again.</Alert>
  if (data.products.length === 0) return <Alert variant="info">No products yet.</Alert>

  return (
    <>
      <h1>All Products</h1>
      <p>
        Showing 1-{data.products.length} of {data.total} results
      </p>
      <Grid>
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Grid>
    </>
  )
}

export default Products