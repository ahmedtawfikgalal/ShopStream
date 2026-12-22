import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { FiMenu, FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi'
import { SidePanel } from '../ui'
import styles from './StoreNavbar.module.css'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Products' },
  { to: '/categories', label: 'Categories' },
]

function SearchBox() {
  return (
    <label className={styles.search}>
      <FiSearch className={styles.searchIcon} aria-hidden="true" />
      <input
        type="search"
        placeholder="Search products..."
        className={styles.searchInput}
        aria-label="Search products"
      />
    </label>
  )
}

function NavLinks({ onClick }) {
  return (
    <ul className={styles.links}>
      {links.map((link) => (
        <li key={link.to}>
          <NavLink
            to={link.to}
            end={link.end}
            onClick={onClick}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            {link.label}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

function StoreNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const cartCount = 0 // Phase 6A: comes from the cart

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <FiMenu />
        </button>

        <Link to="/" className={styles.logo}>ShopStream</Link>

        <nav className={styles.desktopOnly}>
          <NavLinks />
        </nav>

        <div className={styles.actions}>
          <div className={styles.desktopOnly}>
            <SearchBox />
          </div>

          <Link to="/cart" className={styles.iconBtn} aria-label="Cart">
            <FiShoppingCart />
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>

          <Link to="/login" className={styles.iconBtn} aria-label="Account">
            <FiUser />
          </Link>
        </div>
      </div>

      <SidePanel show={menuOpen} onClose={closeMenu} title="ShopStream">
        <div className={styles.panel}>
          <SearchBox />
          <NavLinks onClick={closeMenu} />
        </div>
      </SidePanel>
    </header>
  )
}

export default StoreNavbar