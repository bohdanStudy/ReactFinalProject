import { Outlet, Link, NavLink } from 'react-router'
import { useSavedStore } from '../state/savedStore'

export default function Layout() {
  const count = useSavedStore((state) => state.saved.length)

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="brand">
            Blog
          </Link>
          <nav aria-label="Main">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/saved">Saved: {count}</NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
