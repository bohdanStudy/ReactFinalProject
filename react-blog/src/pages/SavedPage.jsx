import { Link } from 'react-router'
import { useSavedContext, useSavedItemsContext } from '../state/savedContext'

export default function SavedPage() {
  const posts = useSavedContext()
  const dispatch = useSavedItemsContext()

  if (posts.length === 0) {
    return (
      <section>
        <h1>Saved posts</h1>
        <p>No saved posts yet.</p>
      </section>
    )
  }

  return (
    <section>
      <h1>Saved posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
            <button
              type="button"
              onClick={() =>
                dispatch({ type: 'post_unsaved', data: post.id })
              }
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
