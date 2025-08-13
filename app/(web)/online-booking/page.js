import Breadcrumbs from "@/app/_components/Breadcrumbs";
import React from "react";
import BookingForm from "./_components/BookingForm";
import { CustomAnimation } from "@/app/_components/CustomAnimation";

export default function page() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      <Breadcrumbs title={"Online Booking"} />

      <CustomAnimation keyframesName={"slideUp"} cascade={true}>
        <BookingForm />
      </CustomAnimation>
    </div>
  );
}
