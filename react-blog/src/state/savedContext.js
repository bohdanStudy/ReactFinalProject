import { createContext, useContext } from 'react'

export const SavedContext = createContext(null)
export const SavedDispatchContext = createContext(null)

export function useSavedContext() {
  const context = useContext(SavedContext)

  if (context === null) {
    throw new Error(
      'useSavedContext must be used within a SavedContext provider',
    )
  }

  return context
}

export function useSavedDispatch() {
  const context = useContext(SavedDispatchContext)

  if (context === null) {
    throw new Error(
      'useSavedDispatch must be used within a SavedDispatchContext provider',
    )
  }

  return context
}
