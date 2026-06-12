import { api } from '@/shared/lib/api'

export const getFeedbacks = async () => {
    const { data } = await api.get('/feedbacks')
    return data
}
