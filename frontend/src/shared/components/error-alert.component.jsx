import { AlertCircleIcon } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

export const ErrorAlert = ({ description }) => {
  return (
    <div className='p-4 size-full'>
      <Alert
        variant='destructive'
        className='size-full flex flex-col justify-center items-center gap-4'
      >
        <div className='flex justify-center items-center gap-2'>
          <AlertCircleIcon />

          <AlertTitle>Something went wrong!</AlertTitle>
        </div>
        
        <AlertDescription className='max-w-100'>{description}</AlertDescription>
      </Alert>
    </div>
  )
}
