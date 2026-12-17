import { Outlet, Link } from 'react-router'
import { useSavedContext } from '../state/savedContext'

export default function Layout() {
  const posts = useSavedContext()

  return (
    <>
      <header>
        <Link to="/">Home</Link>
        {' | '}
        <Link to="/saved">Saved: {posts.length}</Link>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
