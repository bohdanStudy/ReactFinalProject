import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getPost } from '../api/posts'
import NotFoundPage from './NotFoundPage'

export default function PostPage() {
  const { id } = useParams()
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadPost() {
      try {
        const data = await getPost(id, { signal: controller.signal })
        setResult({ postId: id, post: data, error: null })
      } catch (err) {
        if (err.name === 'AbortError') {
          return
        }
        setResult({ postId: id, post: null, error: err })
      }
    }

    loadPost()
    return () => controller.abort()
  }, [id])

  const current = result?.postId === id ? result : null

  if (current === null) {
    return <p>Loading...</p>
  }
  if (current.error) {
    if (current.error.status === 404) {
      return <NotFoundPage />
    }
    return <p role="alert">Error: {current.error.message}</p>
  }

  return (
    <article>
      <h1>{current.post.title}</h1>
      <p>{current.post.body}</p>
      {current.post.tags?.length > 0 && (
        <ul aria-label="Tags">
          {current.post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
      <p>Likes: {current.post.reactions.likes}</p>
      <p>Views: {current.post.views ?? 0}</p>
      <Link to="/">Go home</Link>
    </article>
  )
}
