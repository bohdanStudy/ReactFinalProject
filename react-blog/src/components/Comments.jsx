import { useState } from 'react'
import { useRequest } from '../hooks/useRequest'
import CommentForm from './CommentForm'

export default function Comments({ postId }) {
  const { data, error, isPending } = useRequest(`/posts/${postId}/comments`)
  const [added, setAdded] = useState([])

  if (isPending) {
    return <p>Loading comments...</p>
  }
  if (error) {
    return <p role="alert">Error loading comments: {error.message}</p>
  }
  const comments = [...data.comments, ...added]

  return (
    <>
      {comments.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        <ul aria-label="Comments">
          {comments.map((comment) => (
            <li key={comment.id}>
              <p>{comment.user.fullName}</p>
              <p>{comment.body}</p>
            </li>
          ))}
        </ul>
      )}
      <CommentForm
        postId={postId}
        onAdded={(comment) =>
          setAdded((current) => [
            ...current,
            { ...comment, id: crypto.randomUUID() },
          ])
        }
      />
    </>
  )
}
