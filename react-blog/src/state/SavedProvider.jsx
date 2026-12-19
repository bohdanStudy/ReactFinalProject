import { useReducer } from 'react'
import savedReducer from './savedReducer'
import { SavedContext, SavedDispatchContext } from './savedContext'

export default function SavedProvider({ children }) {
  const [posts, dispatch] = useReducer(savedReducer, [])
  return (
    <SavedContext value={posts}>
      <SavedDispatchContext value={dispatch}>{children}</SavedDispatchContext>
    </SavedContext>
  )
}
