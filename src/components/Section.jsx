import { Link } from 'react-router'
import styles from './Section.module.css'

function Section({ title, text, linkTo, linkLabel, children }) {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link to={linkTo}>{linkLabel}</Link>
      </div>
      {children}
    </section>
  )
}

export default Section