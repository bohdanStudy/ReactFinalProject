import { useParams } from 'react-router'
import { useRequest } from '../hooks/useRequest'
import NotFoundPage from './NotFoundPage'
import PostAuthor from '../components/PostAuthor'
import Comments from '../components/Comments'
import SavePostButton from '../components/SavePostButton'
import PostView from './PostView'

export default function PostPage() {
  const { id } = useParams()
  const { data: post, error, isPending } = useRequest(`/posts/${id}`)

  if (isPending) return <p>Loading...</p>
  if (error) {
    if (error.status === 404) return <NotFoundPage />
    return <p role="alert">Error: {error.message}</p>
  }

  return (
    <PostView
      post={post}
      saveButton={<SavePostButton post={post} />}
      author={<PostAuthor userId={post.userId} />}
      comments={<Comments key={id} postId={id} />}
    />
  )
}
