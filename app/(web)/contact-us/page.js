import Breadcrumbs from "@/app/_components/Breadcrumbs";
import React from "react";
import ContactUsForm from "./_components/ContactUsForm";
import ContactDetails from "./_components/ContactDetails";
import Container from "@/app/_components/Container";
import Wrapper from "@/app/_components/Wrapper";
import ChildWrap from "@/app/_components/ChildWrap";
import { CustomAnimation } from "@/app/_components/CustomAnimation";

export default function page() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      <Breadcrumbs title={"Contact Us"} />

      <Wrapper>
        <Container>
          <ChildWrap>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <CustomAnimation keyframesName={"slideUp"} cascade={true}>
                <ContactDetails />
              </CustomAnimation>
              <CustomAnimation keyframesName={"slideUp"} cascade={true}>
                <ContactUsForm />
              </CustomAnimation>
            </div>
          </ChildWrap>
        </Container>
      </Wrapper>
    </div>
  );
}
