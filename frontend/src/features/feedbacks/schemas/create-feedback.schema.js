import { z } from 'zod'

export const createFeedbackSchema = z.object({
    title: z.string().nonempty('title is required.'),
    message: z.string().nonempty('description is required.')
})
