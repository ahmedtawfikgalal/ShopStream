import { Link } from 'react-router'
import styles from './Breadcrumb.module.css'

function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.list}>
        {items.map(({ label, to }) => (
          <li key={label}>{to ? <Link to={to}>{label}</Link> : label}</li>
        ))}
      </ol>
    </nav>
  )
}

export default Breadcrumb