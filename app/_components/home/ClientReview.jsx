"use client";
import React from "react";
import SwiperSlider from "../SwiperSlider";
import { SwiperSlide } from "swiper/react";
import ClientReviewCard from "../cards/ClientReviewCard";
import Container from "../Container";
import Wrapper from "../Wrapper";
import HeaderTitle from "../HeaderTitle";
import { REVIEW } from "@/app/_assets/data/reviewData";

export default function ClientReview() {
  return (
    <Wrapper>
      <Container>
        <HeaderTitle text={`Client's Reviews`} className={"text-center"} />
        <div className="relative">
          <SwiperSlider
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
          >
            {REVIEW?.map((item, i) => {
              return (
                <SwiperSlide key={i}>
                  <ClientReviewCard item={item} />
                </SwiperSlide>
              );
            })}
          </SwiperSlider>
        </div>
      </Container>
    </Wrapper>
  );
}
