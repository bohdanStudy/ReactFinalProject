import { useRequest } from '../hooks/useRequest'
import PostList from '../components/PostList'

export default function HomePage() {
  const { data, error, isPending } = useRequest('/posts')

  if (isPending) {
    return <p>Loading...</p>
  }
  if (error) {
    return <p>Error: {error.message}</p>
  }
  if (data.posts.length === 0) {
    return <p>No posts available.</p>
  }

  return (
    <>
      <PostList posts={data.posts} />
    </>
  )
}
