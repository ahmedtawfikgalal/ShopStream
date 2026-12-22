import { Grid, Tabs } from '../ui'
import { formatDate } from '../utils/format'
import StarRating from './StarRating'
import styles from './ProductTabs.module.css'

function SpecCard({ title, rows }) {
  return (
    <section className={styles.card}>
      <h3>{title}</h3>
      <dl>
        {rows
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label} className={styles.row}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
      </dl>
    </section>
  )
}

function Specifications({ product }) {
  const { width, height, depth } = product.dimensions

  return (
    <Grid>
      <SpecCard
        title="General"
        rows={[
          ['Brand', product.brand],
          ['SKU', product.sku],
          ['Warranty', product.warranty],
          ['Returns', product.returns],
        ]}
      />
      <SpecCard
        title="Physical"
        rows={[
          ['Weight', product.weight],
          ['Width', width],
          ['Height', height],
          ['Depth', depth],
        ]}
      />
      <section className={styles.card}>
        <h3>In the Box</h3>
        <ul className={styles.tags}>
          {product.inTheBox.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </Grid>
  )
}

function Reviews({ reviews }) {
  if (reviews.length === 0) return <p>No reviews yet.</p>

  return reviews.map((review, index) => (
    <article key={index} className={styles.item}>
      <StarRating value={review.rating} />
      <p>{review.comment}</p>
      <small>
        {review.name}, {formatDate(review.date)}
      </small>
    </article>
  ))
}

function Questions({ questions }) {
  return questions.map(({ question, answer }) => (
    <article key={question} className={styles.item}>
      <strong>{question}</strong>
      <p>{answer}</p>
    </article>
  ))
}

function Downloads({ downloads }) {
  return downloads.map((name) => (
    <p key={name} className={styles.item}>
      {name} <small>Coming soon</small>
    </p>
  ))
}

function ProductTabs({ product }) {
  return (
    <Tabs
      items={[
        { id: 'specs', label: 'Specifications', content: <Specifications product={product} /> },
        { id: 'reviews', label: 'User Reviews', content: <Reviews reviews={product.reviews} /> },
        { id: 'questions', label: 'Q&A', content: <Questions questions={product.questions} /> },
        { id: 'downloads', label: 'Downloads', content: <Downloads downloads={product.downloads} /> },
      ]}
    />
  )
}

export default ProductTabs