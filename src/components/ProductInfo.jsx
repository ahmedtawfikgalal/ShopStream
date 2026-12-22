import { useState } from 'react'
import {
  MdAutorenew,
  MdInventory2,
  MdOutlineLocalShipping,
  MdOutlineShoppingBag,
  MdVerified,
} from 'react-icons/md'
import { Button } from '../ui'
import { formatPrice } from '../utils/format'
import QuantityStepper from './QuantityStepper'
import StarRating from './StarRating'
import styles from './ProductInfo.module.css'

function ProductInfo({ product }) {
  const [quantity, setQuantity] = useState(1)
  const soldOut = product.stock === 0

  return (
    <div>
      <div className={styles.row}>
        {product.badge && <span className={styles.badge}>{product.badge}</span>}
        <span className={styles.small}>SKU: {product.sku}</span>
      </div>
      <h1>{product.title}</h1>
      <div className={styles.row}>
        <StarRating value={product.rating} />
        <strong>{product.rating.toFixed(1)}</strong>
        <span className={styles.small}>{product.reviews.length} reviews</span>
      </div>

      <div className={styles.prices}>
        <span className={styles.price}>{formatPrice(product.price)}</span>
        {product.oldPrice && (
          <>
            <del>{formatPrice(product.oldPrice)}</del>
            <strong className={styles.off}>({product.discount}% OFF)</strong>
          </>
        )}
      </div>
      <p className={styles.small}>Free shipping</p>
      <hr />
      <p className={styles.description}>{product.description}</p>

      <p className={styles.label}>Quantity</p>
      <div className={styles.actions}>
        <QuantityStepper value={quantity} onChange={setQuantity} max={product.stock} />
        <Button disabled={soldOut} className={styles.add}>
          <MdOutlineShoppingBag aria-hidden="true" size={20} /> Add to Cart
        </Button>
        <Button variant="success" disabled={soldOut} className={styles.buy}>
          Buy Now
        </Button>
      </div>

      <ul className={styles.perks}>
        <li><MdVerified aria-hidden="true" /> {product.warranty}</li>
        <li><MdOutlineLocalShipping aria-hidden="true" /> {product.shipping}</li>
        <li><MdAutorenew aria-hidden="true" /> {product.returns}</li>
        <li>
          <MdInventory2 aria-hidden="true" />
          {soldOut ? 'Out of stock' : `${product.stock} in stock`}
        </li>
      </ul>
    </div>
  )
}

export default ProductInfo