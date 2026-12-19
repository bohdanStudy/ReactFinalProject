import { Link, useParams } from 'react-router'
import { useRequest } from '../hooks/useRequest'
import NotFoundPage from './NotFoundPage'
import PostAuthor from '../components/PostAuthor'
import Comments from '../components/Comments'
import SavePostButton from '../components/SavePostButton'

export default function PostPage() {
  const { id } = useParams()
  const {
    data: post,
    error: postError,
    isPending: postIsPending,
  } = useRequest(`/posts/${id}`)

  if (postIsPending) {
    return <p>Loading...</p>
  }
  if (postError) {
    if (postError.status === 404) {
      return <NotFoundPage />
    }
    return <p role="alert">Error: {postError.message}</p>
  }

  return (
    <article>
      <h1>{post.title}</h1>
      <SavePostButton post={post} />
      <PostAuthor userId={post.userId} />
      <p>{post.body}</p>
      <Comments key={id} postId={post.id} />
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
