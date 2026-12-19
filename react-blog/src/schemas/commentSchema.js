import { z } from 'zod'

export const commentSchema = new z.object({
  body: z
    .string()
    .trim()
    .min(3, 'comment length should be grater than 3')
    .max(300, 'comment length should be less than 300'),
})
