import { Link, useParams } from 'react-router'
import { getProduct } from '../api/productsService'
import Breadcrumb from '../components/Breadcrumb'
import ProductGallery from '../components/ProductGallery'
import ProductInfo from '../components/ProductInfo'
import { useFetch } from '../hooks/useFetch'
import { Alert, Spinner } from '../ui'
import styles from './ProductDetails.module.css'
import ProductTabs from '../components/ProductTabs'
import RecommendedProducts from '../components/RecommendedProducts'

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
<RecommendedProducts category={product.category} currentId={product.id} />
    </>
  )
}

export default ProductDetails