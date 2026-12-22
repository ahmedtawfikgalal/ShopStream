import { useState } from 'react'
import styles from './ProductGallery.module.css'

function ProductGallery({ images, title }) {
  const [active, setActive] = useState(0)

  return (
    <div className={styles.gallery}>
      <img src={images[active]} alt={title} className={styles.main} />
      {images.length > 1 && (
        <div className={styles.thumbs}>
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`Show picture ${index + 1}`}
              aria-pressed={index === active}
              className={styles.thumb}
              onClick={() => setActive(index)}
            >
              <img src={image} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery