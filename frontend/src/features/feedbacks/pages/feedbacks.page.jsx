import { toast } from 'sonner'
import { MessagesSquare } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle
} from '@/components/ui/item'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { EmptyOutline, ErrorAlert } from '@/shared/components'

import { FeedbackSkeleton } from '../components'
import { updateFeedbackSchema } from '../schemas'
import { useFeedbacks, useUpdateFeedback } from '../hooks'

export const FeedbacksPage = () => {
  const feedbacks = useFeedbacks()
  const updateFeedback = useUpdateFeedback()
  const form = useForm({
    resolver: zodResolver(updateFeedbackSchema),
  })

  const onChangeHandler = async (input) => {
    await updateFeedback.mutateAsync(input, {
      onSuccess: () => {
        toast.success('Feedback updated successfully.')
        form.reset()
      },
      onError: () => {
        toast.error('Failed to update feedback.')
      }
    })
  }

  if (feedbacks.isPending) {
    return <FeedbackSkeleton />
  }

  if (feedbacks.isError) {
    return <ErrorAlert description={feedbacks.error.message} />
  }

  if (feedbacks.data?.length === 0) {
    return <EmptyOutline title='Feedbacks' description='Please add your feedback by press the below button.' link='/' />
  }

  return (
    <div className='p-4'>
      <ItemGroup>
        {feedbacks.data?.map((feadback) => (
          <Item key={feadback.id} variant='outline' className='flex-col sm:flex-row'>
            <ItemMedia className='hidden sm:inline-block'>
              <MessagesSquare />
            </ItemMedia>

            <ItemContent className='gap-1 self-start sm:self-center'>
              <ItemTitle className='text-lg line-clamp-1'>
                {feadback.title}
              </ItemTitle>

              <ItemDescription>{feadback.message}</ItemDescription>
            </ItemContent>

            <ItemActions className='w-full sm:w-auto sm:self-start'>
              <form className='w-full'>
                <Controller
                  name='status'
                  control={form.control}
                  render={({ field }) => (
                    <Select
                      defaultValue={feadback.status}
                      onValueChange={(status) => {
                        field.onChange(status)
                        onChangeHandler({ id: feadback.id, status})
                      }}
                    >
                      <SelectTrigger className='w-full sm:w-50'>
                        <SelectValue placeholder='Select a status' />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Statuses</SelectLabel>
                          
                          <SelectItem value='NEW'>New</SelectItem>
                          <SelectItem value='IN_REVIEW'>In Review</SelectItem>
                          <SelectItem value='RESOLVED'>Resolved</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  )}
                />
              </form>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
}
