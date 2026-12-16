async function getPosts({ signal } = {}) {
  const response = await fetch('https://dummyjson.com/posts', { signal })

  if (!response.ok) {
    const error = new Error('Network response was not ok')
    error.status = response.status
    throw error
  }

  const data = await response.json()
  return data.posts
}

async function getPost(id, { signal } = {}) {
  const response = await fetch(`https://dummyjson.com/posts/${id}`, { signal })

  if (!response.ok) {
    const error = new Error('Network response was not ok')
    error.status = response.status
    throw error
  }

  const data = await response.json()
  return data
}

export { getPosts }
export { getPost }
