import { Skeleton } from '@/components/ui/skeleton'

export const FeedbackSkeleton = () => {
  return (
    <div className='p-4 space-y-4'>
      {Array.from({ length: 10 }).map((_, index) => (
        <Skeleton key={index} className='w-full h-18.5' />
      ))}
    </div>
  )
}
