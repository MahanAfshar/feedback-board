import { useQuery } from '@tanstack/react-query'

import { getFeedbacks } from '../services'

export const useFeedbacks = () => {
    return useQuery({
        queryKey: ['feedbacks'],
        queryFn: getFeedbacks
    })
}
