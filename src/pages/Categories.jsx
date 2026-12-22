import { Link } from 'react-router'
import { getCategories } from '../api/productsService'
import { useFetch } from '../hooks/useFetch'
import { Alert, Grid, Spinner } from '../ui'
import styles from './Categories.module.css'

function Categories() {
  const { data: categories, loading, error } = useFetch(getCategories)

  if (loading) return <Spinner />
  if (error) return <Alert>We couldn’t load the categories. Please try again.</Alert>

  return (
    <div className={styles.page}>
      <h1>All Categories</h1>
      <Grid columns={4}>
        {categories.map(({ slug, name }) => (
          <Link key={slug} to={`/products?category=${slug}`} className={styles.tile}>
            {name}
          </Link>
        ))}
      </Grid>
    </div>
  )
}

export default Categories