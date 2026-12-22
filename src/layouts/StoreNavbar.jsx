import { useState } from 'react'
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router'
import { FiMenu, FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi'
import { SidePanel } from '../ui'
import styles from './StoreNavbar.module.css'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Products' },
  { to: '/categories', label: 'Categories' },
]

function SearchBox({ onSearch }) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  function handleSubmit(event) {
    event.preventDefault()
    const text = new FormData(event.currentTarget).get('q').trim()
    navigate(text ? `/products?${new URLSearchParams({ q: text })}` : '/products')
    onSearch?.()
  }

  return (
    <form role="search" onSubmit={handleSubmit}>
      <label className={styles.search}>
        <FiSearch className={styles.searchIcon} aria-hidden="true" />
        <input
          key={query}
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Search products..."
          className={styles.searchInput}
          aria-label="Search products"
        />
      </label>
    </form>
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
                    <SearchBox onSearch={closeMenu} />
          <NavLinks onClick={closeMenu} />
        </div>
      </SidePanel>
    </header>
  )
}

export default StoreNavbar