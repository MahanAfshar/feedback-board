import { z } from 'zod'

export const updateFeedbackSchema = z.object({
    id: z.number('Id is required.'),
    status: z.enum(['NEW', 'IN_REVIEW', 'RESOLVED'])
})
