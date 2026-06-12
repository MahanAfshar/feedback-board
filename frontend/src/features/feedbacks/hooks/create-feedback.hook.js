import { useMutation } from '@tanstack/react-query'

import { createFeedback } from '../services'

export const useCreateFeedback = () => {
    return useMutation({
        mutationFn: createFeedback
    })
}
