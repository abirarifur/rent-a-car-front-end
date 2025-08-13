"use client";
import React, { useEffect } from "react";
import Container from "./Container";
import {
  // FaFacebook,
  // FaLinkedin,
  FaPhone,
  // FaTwitter,
  // FaWhatsapp,
} from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { useGetWebCarListQuery } from "@/rtk/service/carService";
import { setCars } from "@/rtk/features/carSlice";
import { setCarType } from "@/rtk/features/carTypeSlice";
import { useGetCarTypeListQuery } from "@/rtk/service/carTypeService";

export default function TopBar() {
  const dispatch = useDispatch();
  const { data } = useGetWebCarListQuery();
  const { data: carType } = useGetCarTypeListQuery();

  useEffect(() => {
    dispatch(setCars(data?.data));
    dispatch(setCarType(carType?.data));
  }, [data, carType]);
  return (
    <div className="bg-primary/80 p-2">
      <Container>
        <div className="text-white flex flex-wrap justify-center sm:justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center gap-x-3">
            <p className="whitespace-nowrap font-bold">Support:</p>
            {/* <p className="whitespace-nowrap">+88 01681100022,</p> */}
            <p className="whitespace-nowrap font-bold">
              sarkerrentacar@gmail.com
            </p>
          </div>
          <div className="flex flex-col">
            <div className="flex gap-1 items-center">
              <FaPhone />{" "}
              <p className="font-bold m-0 leading-none">Hot Line | 24/7 </p>
            </div>
            <p className="font-bold text-xl">+88 01681100022</p>
          </div>
          {/* <div className="flex justify-center gap-4">
            <div className="w-7 h-7 rounded-full bg-white flex justify-center items-center">
              <FaWhatsapp className="text-lg text-primary" />
            </div>
            <div className="w-7 h-7 rounded-full bg-white flex justify-center items-center">
              <FaFacebook className="text-lg text-primary" />
            </div>
            <div className="w-7 h-7 rounded-full bg-white flex justify-center items-center">
              <FaTwitter className="text-lg text-primary" />
            </div>
            <div className="w-7 h-7 rounded-full bg-white flex justify-center items-center">
              <FaLinkedin className="text-lg text-primary" />
            </div>
          </div> */}
        </div>
      </Container>
    </div>
  );
}
