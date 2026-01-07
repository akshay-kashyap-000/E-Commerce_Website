import React from 'react'
import { Skeleton } from './ui/skeleton'

const Simmer = () => {
    return (
        <div>
            <div className='h-20 w-20 border-2 shadow-lg rounded-lg overflow-hidden'>
                <div className='w-full h-full aspect-square overflow-hidden'>
                    <Skeleton className='h-full w-full bg-pink-100' />
                </div>
                <div className='px-2 space-y-2 my-2'>
                    <Skeleton className='w-full h-4 bg-gray-200' />
                    <Skeleton className='w-full h-4 bg-gray-200' />
                    <Skeleton className='w-37 h-8 bg-gray-200' />
                </div>
            </div>
        </div>
    )
}

export default Simmer