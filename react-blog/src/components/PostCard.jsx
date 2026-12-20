import { Link } from 'react-router'
import SavePostButton from './SavePostButton'

export default function PostCard({ post }) {
  return (
    <article className="post-card">
      <div className="post-card-head">
        <h2>
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h2>
        <SavePostButton post={post} />
      </div>
      <p>{post.body.substring(0, 100)}...</p>
      <ul aria-label="Tags">
        {post.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <p className="meta">Likes: {post.reactions.likes}</p>
    </article>
  )
}
