import { api } from '@/shared/lib/api'

export const createFeedback = async (input) => {
    const { data } = await api.post('/feedbacks/create', input)
    return data
}
