import { Link, useParams } from 'react-router'
import { getProduct } from '../api/productsService'
import Breadcrumb from '../components/Breadcrumb'
import CategoryProducts from '../components/CategoryProducts'
import ProductGallery from '../components/ProductGallery'
import ProductInfo from '../components/ProductInfo'
import ProductTabs from '../components/ProductTabs'
import { useFetch } from '../hooks/useFetch'
import { Alert, Spinner } from '../ui'
import styles from './ProductDetails.module.css'

function ProductDetails() {
  const { id } = useParams()
  const { data: product, loading, error } = useFetch(getProduct, id)

  if (loading) return <Spinner />
  if (error?.status === 404) {
    return (
      <Alert variant="info">
        This product doesn’t exist. <Link to="/products">See all products</Link>
      </Alert>
    )
  }
  if (error) return <Alert>We couldn’t load this product. Please try again.</Alert>

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products' },
          { label: product.category.replaceAll('-', ' ') },
          { label: product.title },
        ]}
      />
      <div className={styles.top}>
        <ProductGallery images={product.images} title={product.title} />
        <ProductInfo product={product} />
      </div>
      <ProductTabs product={product} />
      <CategoryProducts
        title="Complete Your Setup"
        text="Recommended products based on your interest."
        category={product.category}
        excludeId={product.id}
      />
    </>
  )
}

export default ProductDetails