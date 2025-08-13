// import slider1 from "@/public/images/slider/1.png";
//import Image from "next/image";
import React from "react";
import Wrapper from "../Wrapper";

export default function WhyChooseUs() {
  return (
    <Wrapper>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[1400px] w-full m-auto items-center">
        <div className="space-y-4">
          <div className="space-y-4">
            <p className="text-yellow-500 text-base md:text-xl">
              Why Choose Us
            </p>

            <h2 className="text-3xl md:text-5xl font-semibold">
              The Best Car Rental Deals in Bangladesh you will ever find
            </h2>
            <hr />
            <div className="divide-y-2 ">
              <div className="py-4">
                <h6 className="text-lg md:text-xl font-semibold">
                  Expert Drivers
                </h6>
                <p>
                  All our drivers are highly skilled professionals with
                  exceptional manners.
                </p>
              </div>
              <div className="py-4">
                <h6 className="text-lg md:text-xl font-semibold">
                  No Hidden Charges
                </h6>
                <p>
                  We believe in transparency, with absolutely no hidden charges
                  in any form.
                </p>
              </div>
              <div className="py-4">
                <h6 className="text-lg md:text-xl font-semibold">
                  Friendly Behavior
                </h6>
                <p>
                  Experience well-mannered and friendly behavior from our highly
                  trained staff.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-[30vh] lg:h-[40vh] relative">
          <img
            src={"/images/slider/1.png"}
            alt="slide-1"
            objectFit="cover"
            fill
          />
        </div>
      </div>
    </Wrapper>
  );
}
