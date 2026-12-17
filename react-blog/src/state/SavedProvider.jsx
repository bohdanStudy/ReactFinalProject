import { useReducer } from 'react'
import savedReducer from './savedReducer'
import { SavedContext, SavedItemsContext } from './savedContext'

export default function SavedProvider({ children }) {
  const [posts, dispatch] = useReducer(savedReducer, [])
  return (
    <SavedContext value={posts}>
      <SavedItemsContext value={dispatch}>{children}</SavedItemsContext>
    </SavedContext>
  )
}
