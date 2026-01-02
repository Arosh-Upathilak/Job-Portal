'use client'
import SectionHeading from "@/components/Helper/SectionHeading";
import { responsive } from "@/constant/constant";
import { CompanyData } from "@/constant/data";
import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import TopCompanyCard from "./TopCompanyCard";


const TopCompany = () => {
  return (
    <div className="pt-16 pb-16">
      <SectionHeading
        heading="Top Companies"
        subHeading="Know your worth and find the job that qualify your life"
      />
      <div className="w-[80%] mx-auto mt-16">
        <Carousel
          showDots={false}
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={4000}
        >
          {
            CompanyData.map((data)=>{
              return(
                  <TopCompanyCard key={data.id} data={data} />
              )
            })
          }

        </Carousel>
        
      </div>
    </div>
  );
};

export default TopCompany;
