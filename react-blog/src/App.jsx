import { useState, useEffect } from 'react'
import { getPosts } from './api/posts'
import './App.css'
import PostList from './components/PostList'

function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    getPosts({ signal: controller.signal })
      .then((data) => setPosts(data))
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err)
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => {
      controller.abort()
    }
  }, [])
  if (loading) {
    return <p>Loading...</p>
  }
  if (error) {
    return <p>Error: {error.message}</p>
  }
  if (posts.length === 0) {
    return <p>No posts available.</p>
  }

  return (
    <>
      <PostList posts={posts} />
    </>
  )
}

export default App
