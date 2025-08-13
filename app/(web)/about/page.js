import Breadcrumbs from "@/app/_components/Breadcrumbs";
import ClientReview from "@/app/_components/home/ClientReview";
import Faq from "@/app/_components/home/Faq";
import WhyChooseUs from "@/app/_components/home/WhyChooseUs";
import React from "react";
import Hero from "./_components/Hero";
import ChildWrap from "@/app/_components/ChildWrap";
import { CustomAnimation } from "@/app/_components/CustomAnimation";

export default function page() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      <Breadcrumbs title={"About Us"} />
      <ChildWrap>
        <CustomAnimation keyframesName={"slideUp"} cascade={true}>
          <Hero />
        </CustomAnimation>
        <CustomAnimation keyframesName={"slideUp"} cascade={true}>
          <WhyChooseUs />
        </CustomAnimation>
        <CustomAnimation keyframesName={"slideUp"} cascade={true}>
          <ClientReview />
        </CustomAnimation>
        <CustomAnimation keyframesName={"slideUp"} cascade={true}>
          <Faq />
        </CustomAnimation>
      </ChildWrap>
    </div>
  );
}
