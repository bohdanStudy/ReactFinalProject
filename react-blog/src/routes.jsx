import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import PostPage from './pages/PostPage'
import SavedPage from './pages/SavedPage'
import NotFoundPage from './pages/NotFoundPage'

export const routes = [
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'posts/:id', Component: PostPage },
      { path: 'saved', Component: SavedPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
