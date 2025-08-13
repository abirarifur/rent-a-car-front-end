import React from "react";
// import slider2 from "@/public/images/slider/2.png";
//import Image from "next/image";
import Wrapper from "@/app/_components/Wrapper";

export default function Hero() {
  return (
    <Wrapper>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[1400px] w-full m-auto items-center">
        <div className="space-y-4 order-2 md:order-1">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-semibold leading-8">
              The Best Car Rental Deals in Bangladesh you will ever find
            </h2>
            <hr />
            <p className="text-center md:text-left">
              We bring the 1st unique experience in Bangladesh for the car
              renting without tidal waves of paperwork, without confusing and
              protocol, without hidden payment traps - just a flat, hassle-free,
              experts experience.Sarker Rent A Car Bangladesh working to provide
              you just the best & smooth experience. At Sarker Rent A Car, we
              believe in providing you with excellent personalized customer
              service partnered with professional standards and reasonable
              prices. That is why we have dedicated our time in making sure you
              have at your disposal a fleet comprised of a wide range of modern
              vehicles. With more than 7 years in the business, you can trust us
              to provide you with the best in car rental services. We have a
              large selection of luxury and economy class cars, sedans, 4-wheel
              drives, pick-ups, vans, and buses seating up twenty two to
              forty-five passengers for you to choose from; all to give you
              unlimited options when it comes to choosing the best for your
              personal or corporate needs.
            </p>
          </div>
        </div>
        <div className="w-full h-[30vh] md:h-[50vh] relative order-1 md:order-2">
          <img
            src={"/images/slider/2.png"}
            alt="slide-1"
            objectFit="cover"
            fill
          />
        </div>
      </div>
    </Wrapper>
  );
}
