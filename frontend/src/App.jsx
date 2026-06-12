import { Routes, Route } from 'react-router'

import { Toaster } from '@/components/ui/sonner'

import { Navbar } from './shared/components'
import { ReactQueryProvider } from './shared/providers'
import { SubmitFeedbackPage, FeedbacksPage } from './features/feedbacks/pages'

export const App = () => {
  return (
    <ReactQueryProvider>
      <Navbar />

      <Routes>
        <Route path='/' element={<SubmitFeedbackPage />} />
        <Route path='/feedbacks' element={<FeedbacksPage />} />
      </Routes>
      
      <Toaster />
    </ReactQueryProvider>
  )
}
