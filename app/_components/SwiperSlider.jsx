"use client";
import React from "react";
import { Swiper } from "swiper/react";
import "swiper/css";

export default function SwiperSlider({ children, ...rest }) {
  return <Swiper {...rest}>{children}</Swiper>;
}
