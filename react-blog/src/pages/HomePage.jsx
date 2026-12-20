import { useState } from 'react'
import { useRequest } from '../hooks/useRequest'
import PostList from '../components/PostList'

export default function HomePage() {
  const { data, error, isPending } = useRequest('/posts')
  const [searchQuery, setSearchQuery] = useState('')

  if (isPending) {
    return <p>Loading...</p>
  }
  if (error) {
    return <p>Error: {error.message}</p>
  }
  if (data.posts.length === 0) {
    return <p>No posts available.</p>
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredPosts = data.posts.filter((post) =>
    post.title.toLowerCase().includes(normalizedQuery),
  )

  return (
    <>
      <h1>Posts</h1>
      <form
        className="search-form"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <label htmlFor="post-search">Search posts by title</label>
        <input
          id="post-search"
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </form>
      <p role="status">{filteredPosts.length === 0 && 'No posts found.'}</p>
      {filteredPosts.length > 0 && <PostList posts={filteredPosts} />}
    </>
  )
}
