import { useState, useEffect } from 'react'
import { get } from '../api/client'

export function useRequest(path) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const data = await get(path, { signal: controller.signal })
        setResult({ path: path, data: data, error: null })
      } catch (err) {
        if (err.name === 'AbortError') {
          return
        }
        setResult({ path: path, data: null, error: err })
      }
    }

    load()
    return () => controller.abort()
  }, [path])

  const current = result?.path === path ? result : null
  return {
    data: current?.data ?? null,
    error: current?.error ?? null,
    isPending: current === null,
  }
}
