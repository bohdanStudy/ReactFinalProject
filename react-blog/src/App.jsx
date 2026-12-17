import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { routes } from './routes'
import SavedProvider from './state/SavedProvider'

const router = createBrowserRouter(routes)

export default function App() {
  return (
    <SavedProvider>
      <RouterProvider router={router} />
    </SavedProvider>
  )
}
