import { useMutation, useQueryClient } from '@tanstack/react-query'

import { updateFeedback } from '../services'

export const useUpdateFeedback = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: updateFeedback,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['feedbacks']
            })
        }
    })
}
