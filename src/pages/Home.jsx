import { Link } from 'react-router'
import CategoryProducts from '../components/CategoryProducts'
import Newsletter from '../components/Newsletter'
import Section from '../components/Section'
import { homeCategories } from '../data/staticData'
import { Button } from '../ui'
import styles from './Home.module.css'

function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div>
          <span className={styles.badge}>New season arrival</span>
          <h1>
            Experience the Future of <span>Innovation.</span>
          </h1>
          <p>
            Explore our curated selection of premium electronics designed to elevate your daily
            stream of life. Precision engineering meets minimalist design.
          </p>
          <div className={styles.actions}>
            <Button as={Link} to="/products">
              Shop Electronics
            </Button>
            <Button as={Link} to="/categories" variant="outline">
              View Collections
            </Button>
          </div>
        </div>
        <img src="/images/home/hero.jpg" alt="Black wireless headphones" />
      </section>

      <Section
        title="Top Categories"
        text="Curated gear for every lifestyle."
        linkTo="/categories"
        linkLabel="See All"
      >
        <div className={styles.tiles}>
          {homeCategories.map(({ title, text, slug, image }) => (
            <Link
              key={slug}
              to={`/products?category=${slug}`}
              className={styles.tile}
              style={{ backgroundImage: `url(${image})` }}
            >
              <span>
                <strong>{title}</strong>
                {text && <small>{text}</small>}
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <CategoryProducts
        title="Featured Products"
        text="The latest and greatest in tech innovation."
        category="mobile-accessories"
      />

      <Newsletter />
    </>
  )
}

export default Home