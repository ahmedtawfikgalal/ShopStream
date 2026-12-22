import { useState } from 'react'
import { Link } from 'react-router'
import { FiCheckCircle, FiMessageSquare, FiSearch } from 'react-icons/fi'
import { popularCategories } from '../data/staticData'
import { Button } from '../ui'
import styles from './NoResults.module.css'

const tips = [
  'Check your spelling for any typos.',
  'Try using more general keywords.',
  'Use the filters to broaden your search.',
]

function NoResults({ query }) {
  const [message, setMessage] = useState('')

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <FiSearch className={styles.searchIcon} aria-hidden="true" />
        <h1>{query ? `No results for “${query}”` : 'No results found'}</h1>
        <p>We couldn’t find exactly what you were looking for.</p>
      </div>

      <div className={styles.cards}>
        <section className={styles.tips}>
          <h2>Need a quick fix?</h2>
          <ul>
            {tips.map((tip) => (
              <li key={tip}>
                <FiCheckCircle aria-hidden="true" />
                {tip}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.chat}>
          <h2>Chat with us</h2>
          <p>Our shopping assistants can help you find the right item.</p>
          <Button variant="success" onClick={() => setMessage('Coming soon: live chat isn’t open yet.')}>
            <FiMessageSquare aria-hidden="true" /> Start Live Chat
          </Button>
          <p role="status">{message}</p>
        </section>
      </div>

      <h2 className={styles.subtitle}>Browse popular categories</h2>
      <div className={styles.categories}>
        {popularCategories.map(({ label, to, icon: Icon }) => (
          <Link key={label} to={to} className={styles.category}>
            <Icon aria-hidden="true" />
            {label}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default NoResults