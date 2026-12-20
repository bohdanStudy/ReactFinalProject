import { Link } from 'react-router'
import { useSavedStore } from '../state/savedStore'

export default function SavedPage() {
  const saved = useSavedStore((state) => state.saved)
  const unsavePost = useSavedStore((state) => state.unsavePost)

  if (saved.length === 0) {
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
      <ul className="saved-list">
        {saved.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
            <button
              type="button"
              aria-label={`Remove from saved: ${post.title}`}
              onClick={() => unsavePost(post.id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
