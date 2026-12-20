import { useSavedStore } from '../state/savedStore'

export default function SavePostButton({ post }) {
  const isSaved = useSavedStore((state) =>
    state.saved.some((p) => p.id === post.id),
  )
  const savePost = useSavedStore((state) => state.savePost)
  const unsavePost = useSavedStore((state) => state.unsavePost)

  return (
    <button
      type="button"
      aria-pressed={isSaved}
      aria-label={`Save post: ${post.title}`}
      onClick={() => (isSaved ? unsavePost(post.id) : savePost(post))}
    >
      Save
    </button>
  )
}
