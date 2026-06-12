import { Link } from 'react-router'
import { CirclePlus, CloudAlert } from 'lucide-react'

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty'
import { Button } from '@/components/ui/button'

export const EmptyOutline = ({ title, description, link }) => {
  return (
    <div className='p-4 h-full'>
      <Empty className='border min-h-full'>
        <EmptyHeader>
          <EmptyMedia variant='icon'>
            <CloudAlert />
          </EmptyMedia>

          <EmptyTitle>{title} is empty.</EmptyTitle>

          <EmptyDescription>{description}</EmptyDescription>
        </EmptyHeader>

        <EmptyContent>
          <Button variant='outline' size='lg' className='p-0'>
            <Link
              to={link}
              className='flex items-center gap-2 px-2.5 size-full'
            >
              <CirclePlus />
              add
            </Link>
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}
