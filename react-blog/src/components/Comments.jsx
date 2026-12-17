import { useRequest } from '../hooks/useRequest'

export default function Comments({ postId }) {
  const { data, error, isPending } = useRequest(`/posts/${postId}/comments`)

  if (isPending) {
    return <p>Loading comments...</p>
  }
  if (error) {
    return <p role="alert">Error loading comments: {error.message}</p>
  }
  if (!data) {
    return null
  }
  if (data.comments.length === 0) {
    return <p>No comments yet.</p>
  }
  return (
    <ul aria-label="Comments">
      {data.comments.map((comment) => (
        <li key={comment.id}>
          <p>{comment.user.fullName}</p>
          <p>{comment.body}</p>
        </li>
      ))}
    </ul>
  )
}
