import { useSavedContext, useSavedItemsContext } from '../state/savedContext'

export default function SavePostButton({ post }) {
  const posts = useSavedContext()
  const dispatch = useSavedItemsContext()
  const isSaved = posts.some((savedPost) => savedPost.id === post.id)

  function toggleSaved() {
    dispatch({
      type: isSaved ? 'post_unsaved' : 'post_saved',
      data: isSaved ? post.id : post,
    })
  }

  return (
    <button type="button" aria-pressed={isSaved} onClick={toggleSaved}>
      {isSaved ? 'Saved' : 'Save'}
    </button>
  )
}
