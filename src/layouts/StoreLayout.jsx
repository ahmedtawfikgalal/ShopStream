import { Outlet } from 'react-router'
import StoreNavbar from './StoreNavbar'
import StoreFooter from './StoreFooter'

function StoreLayout() {
  return (
    <>
      <StoreNavbar />
      <main className="container py-4">
        <Outlet />
      </main>
      <StoreFooter />
    </>
  )
}

export default StoreLayout