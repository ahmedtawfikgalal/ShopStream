import { NavLink } from 'react-router'
import { FiBox, FiLogOut, FiShoppingBag, FiUsers } from 'react-icons/fi'
import styles from './AdminSidebar.module.css'

const links = [
  { to: '/admin/products', label: 'Inventory', icon: FiBox },
  { to: '/admin/carts', label: 'Orders', icon: FiShoppingBag },
  { to: '/admin/users', label: 'Customers', icon: FiUsers },
]

function AdminSidebar({ onNavigate }) {
  return (
    <div className={styles.sidebar}>
      <div className={styles.brand}>
        <p className={styles.logo}>ShopStream</p>
        <p className={styles.sub}>Admin Panel</p>
      </div>

      <nav>
        <ul className={styles.links}>
          {links.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={onNavigate}
                className={({ isActive }) =>
                  isActive ? `${styles.link} ${styles.active}` : styles.link
                }
              >
                <Icon aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.profile}>
        <div>
          <p className={styles.name}>Admin</p>
          <p className={styles.role}>Store Manager</p>
        </div>
        {/* Phase 4A: real sign out */}
        <button type="button" className={styles.signOut} aria-label="Sign out">
          <FiLogOut />
        </button>
      </div>
    </div>
  )
}

export default AdminSidebar