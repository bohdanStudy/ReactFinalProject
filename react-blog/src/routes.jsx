import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import PostPage from './pages/PostPage'
import NotFoundPage from './pages/NotFoundPage'

export const routes = [
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'posts/:id', Component: PostPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]
