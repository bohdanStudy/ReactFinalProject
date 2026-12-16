import { Outlet, Link } from 'react-router'

export default function Layout() {
  return (
    <>
      <header>
        <Link to="/">Home</Link>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
