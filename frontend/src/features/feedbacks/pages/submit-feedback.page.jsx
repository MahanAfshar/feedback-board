import { toast } from 'sonner'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Textarea } from '@/components/ui/textarea'

import { useCreateFeedback } from '../hooks'
import { createFeedbackSchema } from '../schemas'

export const SubmitFeedbackPage = () => {
  const createFeedback = useCreateFeedback()
  const form = useForm({
    resolver: zodResolver(createFeedbackSchema),
    defaultValues: {
      title: '',
      message: ''
    }
  })

  const onSubmit = async (input) => {
    await createFeedback.mutateAsync(input, {
      onSuccess: () => {
        toast.success('Feedback created successfully.')
        form.reset()
      },
      onError: () => {
        toast.error('Failed to create feedback.')
      }
    })
  }

  return (
    <div className='grow flex items-center justify-center p-4'>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        onReset={() => form.reset()}
        className='w-full max-w-sm'
      >
        <Card>
          <CardHeader>
            <CardTitle>Create Feedback</CardTitle>

            <CardDescription>
              You can create your feadback and send it.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <FieldGroup>
              <Controller
                name='title'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor='fieldgroup-title'>Title</FieldLabel>

                    <Input
                      id='fieldgroup-title'
                      placeholder='Please enter your feedback title'
                      aria-invalid={fieldState.invalid}
                      autoComplete='off'
                      {...field}
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name='message'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor='fieldgroup-message'>
                      Message
                    </FieldLabel>

                    <Textarea
                      id='fieldgroup-message'
                      placeholder='Please enter your feedback message'
                      aria-invalid={fieldState.invalid}
                      autoComplete='off'
                      {...field}
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </CardContent>

          <CardFooter className='flex-col gap-2'>
            <Field className='grid grid-cols-4'>
              <Button type='reset' variant='outline'>
                Reset
              </Button>

              <Button type='submit' className='col-span-3'>
                {createFeedback.isPending ? <Spinner /> : 'Submit'}
              </Button>
            </Field>
          </CardFooter>
        </Card>
      </form>
    </div>
  )
}
