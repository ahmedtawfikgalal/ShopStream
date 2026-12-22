import { useState } from 'react'
import { Button } from '../ui'
import styles from './Newsletter.module.css'

function Newsletter() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Coming soon: the newsletter isn’t open yet.')
  }

  return (
    <section className={styles.box}>
      <h2>Stay Ahead of the Stream</h2>
      <p>
        Join our inner circle for exclusive early access to product launches, seasonal deals, and
        curated tech trends.
      </p>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input type="email" required placeholder="Enter your email" aria-label="Email" />
        <Button type="submit" variant="success">
          Join Now
        </Button>
      </form>
      <p role="status">{message}</p>
    </section>
  )
}

export default Newsletter