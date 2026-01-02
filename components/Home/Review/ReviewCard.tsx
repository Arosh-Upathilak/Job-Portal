import { ReviewCardProps } from '@/constant/type'
import React from 'react'
import Image from 'next/image'

const ReviewCard = ({image,title,username,userRole}:ReviewCardProps) => {
  return (
    <div className='w-full lg:w-[60%] mx-auto'>
      <Image src={image} alt="image" width={80} height={80} className="object-cover mx-auto"/>
      <h1 className='mt-4 text-lg font-bold text-blue-600 dark:text-white text-center'>{title}</h1>
      <p className='pt-4 text-center text-gray-600 dark:text-gray-400 '>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Totam quidem a provident delectus tenetur quas consequatur debitis deleniti, est ea, suscipit optio, placeat cumque sit ab saepe at itaque dignissimos nam! Reiciendis laudantium expedita cum.</p>
      <div className='mt-8 text-center'>
        <h1 className='text-xl font-semibold text-gray-700 dark:text-gray-200'>{username}</h1>
        <p className='text-gray-600 text-sm mt-2 dark:text-gray-400'>{userRole}</p>
      </div>
    </div>
  )
}

export default ReviewCard
