import { getProductsByCategory } from '../api/productsService'
import { useFetch } from '../hooks/useFetch'
import { Grid, Spinner } from '../ui'
import ProductCard from './ProductCard'
import Section from './Section'

function CategoryProducts({ title, text, category, excludeId }) {
  const { data, loading, error } = useFetch(getProductsByCategory, category)

  if (loading) return <Spinner />
  if (error) return null

  const products = data.products.filter((p) => p.id !== excludeId).slice(0, 4)
  if (products.length === 0) return null

  return (
    <Section title={title} text={text} linkTo="/products" linkLabel="View All">
      <Grid columns={4}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Grid>
    </Section>
  )
}

export default CategoryProducts