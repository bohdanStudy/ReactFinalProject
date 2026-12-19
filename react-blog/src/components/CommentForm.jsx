import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { post } from '../api/client'
import { commentSchema } from '../schemas/commentSchema'

const userId = 1

export default function CommentForm({ postId, onAdded }) {
  const [serverError, setServerError] = useState('')
  const [status, setStatus] = useState('')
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
    if (isSubmitting) return
    setServerError('')
    setStatus('')
    try {
      const comment = await post('/comments/add', {
        body,
        postId: Number(postId),
        userId,
      })
      reset()
      onAdded(comment)
      setStatus('Comment added')
    } catch (err) {
      setServerError(err.message)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(submitComment)}>
      <label htmlFor="comment-body">Comment</label>
      <textarea
        id="comment-body"
        {...register('body')}
        aria-invalid={errors.body ? 'true' : 'false'}
        aria-describedby="comment-body-error"
      />
      <p id="comment-body-error">{errors.body?.message}</p>
      <p role="alert">
        {serverError && `Failed to add comment: ${serverError}`}
      </p>
      <p role="status">{status}</p>
      <button type="submit" aria-disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Send'}
      </button>
    </form>
  )
}
