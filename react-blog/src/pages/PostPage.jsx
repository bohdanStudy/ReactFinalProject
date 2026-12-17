import { Link, useParams } from 'react-router'
import { useRequest } from '../hooks/useRequest'
import NotFoundPage from './NotFoundPage'

export default function PostPage() {
  const { id } = useParams()
  const { data: post, error, isPending } = useRequest(`/posts/${id}`)

  if (isPending) {
    return <p>Loading...</p>
  }
  if (error) {
    if (error.status === 404) {
      return <NotFoundPage />
    }
    return <p role="alert">Error: {error.message}</p>
  }

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      {post.tags?.length > 0 && (
        <ul aria-label="Tags">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
      <p>Likes: {post.reactions.likes}</p>
      <p>Views: {post.views ?? 0}</p>
      <Link to="/">Go home</Link>
    </article>
  )
}
