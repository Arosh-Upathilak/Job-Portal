import React from 'react'
import { categoryData } from "@/constant/data";
import SectionHeading from '../../Helper/SectionHeading';
import CategoryCard from './CategoryCard';

const Category = () => {
  return (
    <div className='pt-16 pb-16'>
      <SectionHeading heading='Popular Job Categories' subHeading='2025 jobs live - 293 add today'/>
      <div className='w-[80%] mx-auto mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
        {categoryData.map((category,index)=>{
            return(
                <div key={category.id} data-aos="fade-right" data-aos-anchor-placement="top-center" data-aos-delay={index*100}>
                    <CategoryCard category={category} />
                </div>
            )
        })}
      </div>
    </div>
  )
}

export default Category
