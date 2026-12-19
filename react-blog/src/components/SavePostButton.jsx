import { useSavedContext, useSavedDispatch } from '../state/savedContext'

export default function SavePostButton({ post }) {
  const posts = useSavedContext()
  const dispatch = useSavedDispatch()
  const isSaved = posts.some((savedPost) => savedPost.id === post.id)

  function toggleSaved() {
    dispatch({
      type: isSaved ? 'post_unsaved' : 'post_saved',
      data: isSaved ? post.id : post,
    })
  }

  return (
    <button type="button" aria-pressed={isSaved} onClick={toggleSaved}>
      Save
    </button>
  )
}
