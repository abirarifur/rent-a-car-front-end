import { CustomAnimation } from "../_components/CustomAnimation";
import Cars from "../_components/home/Cars";
import ClientReview from "../_components/home/ClientReview";
import Faq from "../_components/home/Faq";
import Hero from "../_components/home/Hero";
import OurPartners from "../_components/home/OurPartners";
import WhyChooseUs from "../_components/home/WhyChooseUs";

export default function Home() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)] px-4">
      <Hero />
      {/* <Booking /> */}
      <CustomAnimation keyframesName={"slideUp"} cascade={true}>
        <WhyChooseUs />
      </CustomAnimation>
      <CustomAnimation keyframesName={"slideUp"} cascade={true}>
        <Cars />
      </CustomAnimation>
      <CustomAnimation keyframesName={"slideUp"} cascade={true}>
        <ClientReview />
      </CustomAnimation>
      <CustomAnimation keyframesName={"slideUp"} cascade={true}>
        <Faq />{" "}
      </CustomAnimation>
      <CustomAnimation keyframesName={"slideUp"} cascade={true}>
        <OurPartners />
      </CustomAnimation>
    </div>
  );
}
