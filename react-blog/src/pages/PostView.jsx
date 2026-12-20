import { Link } from 'react-router'

export default function PostView({ post, saveButton, author, comments }) {
  return (
    <article>
      <h1>{post.title}</h1>
      {saveButton}
      {author}
      <p>{post.body}</p>
      {comments}
      {post.tags?.length > 0 && (
        <ul aria-label="Tags">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
      <p className="meta">
        Likes: {post.reactions.likes} · Views: {post.views}
      </p>
      <Link to="/">Go home</Link>
    </article>
  )
}
