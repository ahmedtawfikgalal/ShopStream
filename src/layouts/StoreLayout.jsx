import { Link, Outlet } from 'react-router'

function StoreLayout() {
  return (
    <>
      <header>
        <Link to="/">Home</Link> | <Link to="/products">Products</Link> |{' '}
        <Link to="/categories">Categories</Link> | <Link to="/cart">Cart</Link> |{' '}
        <Link to="/login">Login</Link> | <Link to="/admin">Admin</Link>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>Footer</footer>
    </>
  )
}

export default StoreLayout