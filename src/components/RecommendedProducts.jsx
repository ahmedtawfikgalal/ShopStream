import { Link } from 'react-router'
import { getProductsByCategory } from '../api/productsService'
import { useFetch } from '../hooks/useFetch'
import { Grid, Spinner } from '../ui'
import ProductCard from './ProductCard'
import styles from './RecommendedProducts.module.css'

function RecommendedProducts({ category, currentId }) {
  const { data, loading, error } = useFetch(getProductsByCategory, category)

  if (loading) return <Spinner />
  if (error) return null

  const products = data.products.filter((p) => p.id !== currentId).slice(0, 4)
  if (products.length === 0) return null

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <div>
          <h2>Complete Your Setup</h2>
          <p>Recommended products based on your interest.</p>
        </div>
        <Link to="/products">View All</Link>
      </div>
      <Grid columns={4}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Grid>
    </section>
  )
}

export default RecommendedProducts