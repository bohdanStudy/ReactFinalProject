const API_URL = 'https://dummyjson.com'

async function get(path, { signal } = {}) {
  const response = await fetch(API_URL + path, { signal })
  if (!response.ok) {
    const error = new Error('Failed to fetch ' + path)
    error.status = response.status
    throw error
  }
  return response.json()
}

async function post(path, body) {
  const response = await fetch(API_URL + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    const error = new Error('Failed to post to ' + path)
    error.status = response.status
    throw error
  }
  return response.json()
}

export { get, post }
