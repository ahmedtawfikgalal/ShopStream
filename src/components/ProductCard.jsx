import { Link } from 'react-router'
import { MdAddShoppingCart, MdStar } from 'react-icons/md'
import { Button } from '../ui'
import { formatPrice } from '../utils/format'
import styles from './ProductCard.module.css'

function ProductCard({ product }) {
  const { id, title, description, image, badge, discount, rating, price, oldPrice } = product

  return (
    <article className={styles.card}>
      <Link to={`/products/${id}`} className={styles.link}>
        <div className={styles.media}>
          <img src={image} alt="" loading="lazy" className={styles.image} />
          {badge && <span className={styles.badge}>{badge}</span>}
          {discount > 0 && <span className={styles.discount}>-{discount}%</span>}
        </div>
        <div className={styles.heading}>
          <h2 className={styles.title}>{title}</h2>
          <span className={styles.rating}>
            <MdStar aria-hidden="true" className={styles.star} />
            {rating.toFixed(1)}
          </span>
        </div>
      </Link>
      <p className={styles.text}>{description}</p>
      <div className={styles.footer}>
        <div>
          <div className={styles.price}>{formatPrice(price)}</div>
          {oldPrice && <del className={styles.oldPrice}>{formatPrice(oldPrice)}</del>}
        </div>
        <Button aria-label={`Add ${title} to cart`}>
          <MdAddShoppingCart aria-hidden="true" size={20} /> Add
        </Button>
      </div>
    </article>
  )
}

export default ProductCard