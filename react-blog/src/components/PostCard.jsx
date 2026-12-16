export default function PostCard({ post }) {
  return (
    <div className="post-card">
      <h2>{post.title}</h2>
      <p>{post.body.substring(0, 100)}...</p>
      <p>Tags: {post.tags.join(', ')}</p>
      <p>Likes: {post.reactions.likes}</p>
    </div>
  )
}
