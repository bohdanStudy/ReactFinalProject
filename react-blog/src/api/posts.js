async function getPosts({ signal } = {}) {
  const response = await fetch('https://dummyjson.com/posts', { signal })

  if (!response.ok) {
    // throw new Error('Network response was not ok')
    const error = new Error('Network response was not ok')
    error.status = response.status
    throw error
  }

  const data = await response.json()
  return data.posts
}

export { getPosts }
