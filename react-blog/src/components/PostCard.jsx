import { Link } from 'react-router'

export default function PostCard({ post }) {
  return (
    <div className="post-card">
      <Link to={`/posts/${post.id}`}>{post.title}</Link>
      <p>{post.body.substring(0, 100)}...</p>
      <p>Tags: {post.tags.join(', ')}</p>
      <p>Likes: {post.reactions.likes}</p>
    </div>
  )
}
