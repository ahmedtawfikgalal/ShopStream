import { Link, NavLink } from 'react-router'
import { FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi'
import styles from './StoreNavbar.module.css'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Products' },
  { to: '/categories', label: 'Categories' },
]

function StoreNavbar() {
  const cartCount = 0 // Phase 6A: comes from the cart

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>ShopStream</Link>

        <nav>
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    isActive ? `${styles.link} ${styles.active}` : styles.link
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <label className={styles.search}>
            <FiSearch className={styles.searchIcon} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search products..."
              className={styles.searchInput}
              aria-label="Search products"
            />
          </label>

          <Link to="/cart" className={styles.iconBtn} aria-label="Cart">
            <FiShoppingCart />
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>

          <Link to="/login" className={styles.iconBtn} aria-label="Account">
            <FiUser />
          </Link>
        </div>
      </div>
    </header>
  )
}

export default StoreNavbar