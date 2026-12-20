import { create } from 'zustand'

export const useSavedStore = create((set) => ({
  saved: [],
  savePost: (post) =>
    set((state) =>
      state.saved.some((p) => p.id === post.id)
        ? state
        : { saved: [...state.saved, post] },
    ),
  unsavePost: (id) =>
    set((state) => ({ saved: state.saved.filter((p) => p.id !== id) })),
}))
