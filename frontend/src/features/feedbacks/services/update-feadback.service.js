import { api } from '@/shared/lib/api'

export const updateFeedback = async (input) => {
    const { data } = await api.patch('/feedbacks/update', input)
    return data
}
