"use client";
import React from "react";
import SwiperSlider from "../SwiperSlider";
import { SwiperSlide } from "swiper/react";

import HeroSlideDetails from "./HeroSlideDetails";
import { Autoplay } from "swiper/modules";
import { useGetHeroSliderListQuery } from "@/rtk/service/heroSliderService";

export default function Hero() {
  const { data } = useGetHeroSliderListQuery();
  const sliderData = data?.data;
  return (
    <div className="relative">
      <SwiperSlider
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}
      >
        {sliderData?.map((item, index) => (
          <SwiperSlide key={index}>
            <HeroSlideDetails image={item.image_url} data={item} />
          </SwiperSlide>
        ))}
      </SwiperSlider>
    </div>
  );
}
