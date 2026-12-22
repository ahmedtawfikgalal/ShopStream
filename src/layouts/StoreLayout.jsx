import { Outlet } from 'react-router'
import StoreFooter from './StoreFooter'
import StoreNavbar from './StoreNavbar'
import styles from './StoreLayout.module.css'

function StoreLayout() {
  return (
    <>
      <StoreNavbar />
      <main className={styles.main}>
        <Outlet />
      </main>
      <StoreFooter />
    </>
  )
}

export default StoreLayout