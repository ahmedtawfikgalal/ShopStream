import { useState } from 'react'
import { Outlet } from 'react-router'
import { FiMenu } from 'react-icons/fi'
import { SidePanel } from '../ui'
import AdminSidebar from './AdminSidebar'
import styles from './AdminLayout.module.css'

function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <AdminSidebar />
      </aside>

      <div className={styles.content}>
        <header className={styles.topbar}>
          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <FiMenu />
          </button>
          <span className={styles.topbarTitle}>ShopStream Admin</span>
        </header>

        <main className={styles.main}>
          <Outlet />
        </main>
      </div>

      <SidePanel show={menuOpen} onClose={closeMenu} title="Admin menu">
        <AdminSidebar onNavigate={closeMenu} />
      </SidePanel>
    </div>
  )
}

export default AdminLayout