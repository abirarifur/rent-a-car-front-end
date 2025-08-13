import { Button } from "antd";
//import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function HeroSlideDetails({ image, data }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-10 max-w-[1400px] w-full m-auto items-center">
      <div className="space-y-5">
        <div className="space-y-2 md:space-y-4">
          <p className="text-yellow-500 text-base md:text-xl">
            {data?.heading}
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold leading-8">
            {data?.title}
          </h2>
          <p>{data?.description}</p>
        </div>
        <div>
          <Link href="/online-booking">
            <Button type="primary" size={"large"} danger>
              Book Now
            </Button>
          </Link>
        </div>
      </div>
      <div className="w-full h-[30vh] md:h-[40vh] relative">
        <img src={image} alt="slide-1" style={{ width: "100%" }} />
      </div>
    </div>
  );
}
