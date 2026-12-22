import { MdStar, MdStarBorder, MdStarHalf } from 'react-icons/md'
import styles from './StarRating.module.css'

function StarRating({ value }) {
  const rounded = Math.round(value * 2) / 2

  return (
    <span role="img" aria-label={`${value} out of 5 stars`} className={styles.stars}>
      {[1, 2, 3, 4, 5].map((star) => {
        if (rounded >= star) return <MdStar key={star} />
        if (rounded >= star - 0.5) return <MdStarHalf key={star} />
        return <MdStarBorder key={star} />
      })}
    </span>
  )
}

export default StarRating