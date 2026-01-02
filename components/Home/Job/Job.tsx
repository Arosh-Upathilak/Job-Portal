import React from 'react'
import SectionHeading from '../../Helper/SectionHeading'
import { jobs } from '@/constant/data'
import JobCard from './JobCard'

const Job = () => {
  return (
    <div className='pt-16 pb-16'>
        <SectionHeading 
        heading='Featured Jobs'
        subHeading='Know your worth and file te job that quality your life'/>
        <div className='w-[95%] sm:w-[80%] mt-16 mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 items-center'>
            {jobs.map((job,index)=>{
                return(
                    <div key={job.id} data-aos="fade-up" data-aos-anchor-placement="top-center" data-aos-delay={index*100}>
                        <JobCard job={job}/>
                    </div>
                )
            })}
        </div>
        <div className="mt-10 text-center">
            <button className="px-10 py-3 bg-blue-700 text-white cursor-pointer rounded-lg hover:bg-blue-300 transition-all duration-200">Load more Listing</button>
      </div>
    </div>
  )
}

export default Job
