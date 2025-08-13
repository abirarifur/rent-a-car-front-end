import HeaderTitle from "@/app/_components/HeaderTitle";
import React from "react";
import { BiPhoneCall } from "react-icons/bi";
import { FaMailBulk } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

export default function ContactDetails() {
  return (
    <div className="space-y-4">
      <HeaderTitle text={`Contact information`} />
      <div className="flex flex-col gap-2">
        <div>
          <h3 className="text-xl font-semibold">Head Office:</h3>
          <div className="flex items-center gap-1">
            <FaLocationDot className="text-primary" />
            <p className="flex-1">
              SECTOR #04, ROAD#14/C, HOUSE #07, (LIFT-5A), UTTARA, DHAKA-1230
            </p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Rental Booth Office:</h3>
          <div className="flex items-center gap-1">
            <FaLocationDot className="text-primary" />
            <p className="flex-1">
              SECTOR#03, ROAD#2, PLOT#58, UTTARA, DHAKA-1230
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-10">
        <div className="space-y-2">
          <h6 className="text-base font-medium text-center md:text-left flex items-center gap-1 ">
            <FaMailBulk /> Email Address
          </h6>
          <p className="p-2 rounded bg-primary/70 text-white">
            sarkerrentacar@gmail.com
          </p>
        </div>
        <div className="space-y-2">
          <h6 className="text-base font-medium text-center md:text-left flex items-center gap-1">
            <BiPhoneCall /> Phone
          </h6>
          <p className="p-2 rounded bg-primary/70 text-white">
            +88 013242463700
          </p>
        </div>
        <div className="space-y-2">
          <h6 className="text-base font-medium text-center md:text-left flex items-center gap-1">
            <BiPhoneCall />
            Mobile
          </h6>
          <p className="p-2 rounded bg-primary/70 text-white">
            +88 01681100022
          </p>
          <p className="p-2 rounded bg-primary/70 text-white">
            +88 01946717800
          </p>
        </div>
      </div>
    </div>
  );
}
