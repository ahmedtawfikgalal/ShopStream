import { Link, Outlet } from 'react-router'

function AdminLayout() {
  return (
    <>
      <aside>
        <Link to="/admin/products">Inventory</Link> |{' '}
        <Link to="/admin/carts">Orders</Link> |{' '}
        <Link to="/admin/users">Customers</Link> | <Link to="/">Back to store</Link>
      </aside>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default AdminLayout