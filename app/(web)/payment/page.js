import Breadcrumbs from "@/app/_components/Breadcrumbs";
import React from "react";
import PaymentDetails from "./_components/PaymentDetails";
import OurPartners from "@/app/_components/home/OurPartners";
import { CustomAnimation } from "@/app/_components/CustomAnimation";

export default function page() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      <Breadcrumbs title={"Online Payment Process"} />
      <div className="px-4">
        <CustomAnimation keyframesName={"slideUp"} cascade={true}>
          <PaymentDetails />
        </CustomAnimation>
        <CustomAnimation keyframesName={"slideUp"} cascade={true}>
          <OurPartners />
        </CustomAnimation>
      </div>
    </div>
  );
}
