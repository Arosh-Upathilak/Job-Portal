"use client";
import SectionHeading from "@/components/Helper/SectionHeading";
import { responsiveReview } from "@/constant/constant";
import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ReviewCard from "./ReviewCard";

const Review = () => {
  return (
    <div className="pt-16 pb-16">
      <SectionHeading
        heading="Testimonials From Customers"
        subHeading="Lorem ipsum dolor sit amet elit, sed do eiusmod tempor"
      />

      <div className="w-[80%] mx-auto mt-16">
        <Carousel
          showDots={false}
          responsive={responsiveReview}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={4000}
        >
          <ReviewCard
            image="/images/u1.png"
            title="Great Quality"
            username="Jasica Doe"
            userRole="App Developer"
          />
          <ReviewCard
            image="/images/u2.png"
            title="Awesome Work!"
            username="Jason Doe"
            userRole="web Developer"
          />

          <ReviewCard
            image="/images/u3.png"
            title="Best work!"
            username="Jenny Doe"
            userRole="Game Developer"
          />
        </Carousel>
      </div>
    </div>
  );
};

export default Review;
