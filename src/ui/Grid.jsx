import styles from './Grid.module.css'

function Grid({ columns = 3, children }) {
  return (
    <div className={styles.grid} style={{ '--columns': columns }}>
      {children}
    </div>
  )
}

export default Grid