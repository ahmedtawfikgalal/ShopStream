import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import styles from './Pagination.module.css'

// First page, last page, and three pages around the current one
function getPages(page, totalPages) {
  const start = Math.min(Math.max(page - 1, 1), totalPages - 2)
  const pages = [1, start, start + 1, start + 2, totalPages]
  return [...new Set(pages)].filter((p) => p >= 1)
}

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  const pages = getPages(page, totalPages)

  return (
    <nav className={styles.pagination} aria-label="Pages">
      <button
        type="button"
        className={styles.arrow}
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        <FiChevronLeft />
      </button>

      {pages.map((p, index) => (
        <span key={p} className={styles.item}>
          {index > 0 && p - pages[index - 1] > 1 && <span className={styles.dots}>…</span>}
          <button
            type="button"
            className={p === page ? `${styles.number} ${styles.active}` : styles.number}
            onClick={() => onChange(p)}
            aria-label={`Page ${p}`}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        </span>
      ))}

      <button
        type="button"
        className={styles.arrow}
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
      >
        <FiChevronRight />
      </button>
    </nav>
  )
}

export default Pagination