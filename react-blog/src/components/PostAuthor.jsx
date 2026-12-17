import { useRequest } from '../hooks/useRequest'

export default function PostAuthor({ userId }) {
  const {
    data: author,
    error: error,
    isPending: isPending,
  } = useRequest(`/users/${userId}`)

  if (isPending) {
    return <p>Loading author...</p>
  }
  if (error) {
    return <p role="alert">Error loading author: {error.message}</p>
  }

  return (
    <p>
      Author: {author.firstName} {author.lastName}
    </p>
  )
}
