import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { post } from '../api/client'
import { commentSchema } from '../schemas/commentSchema'

const userId = 1

export default function CommentForm({ postId, onAdded }) {
  const [serverError, setServerError] = useState('')
  const [status, setStatus] = useState('')
  const isSubmittingRef = useRef(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(commentSchema),
    defaultValues: { body: '' },
    mode: 'onTouched',
  })

  async function submitComment({ body }) {
    setServerError('')
    setStatus('')

    try {
      const comment = await post('/comments/add', { body, postId, userId })
      reset()
      onAdded(comment)
      setStatus('Comment added')
    } catch (error) {
      setServerError(error.message)
    } finally {
      isSubmittingRef.current = false
    }
  }

  function handleFormSubmit(event) {
    if (isSubmittingRef.current) {
      event.preventDefault()
      return
    }

    isSubmittingRef.current = true
    handleSubmit(submitComment, () => {
      isSubmittingRef.current = false
    })(event)
  }

  return (
    <form noValidate onSubmit={handleFormSubmit}>
      <label htmlFor="comment-body">Comment</label>
      <textarea
        id="comment-body"
        aria-invalid={errors.body ? 'true' : 'false'}
        aria-describedby={errors.body ? 'comment-body-error' : undefined}
        {...register('body')}
      />
      {errors.body && (
        <p id="comment-body-error" role="alert">
          {errors.body.message}
        </p>
      )}
      {serverError && <p role="alert">{serverError}</p>}
      {status && <p role="status">{status}</p>}
      <button type="submit" aria-disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Send'}
      </button>
    </form>
  )
}
