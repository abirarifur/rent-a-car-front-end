"use client";
import React from "react";
import Container from "../Container";
import Wrapper from "../Wrapper";
//import Image from "next/image";
// import partner1 from "@/public/images/partner/1.png";
// import partner2 from "@/public/images/partner/2.png";
// import partner3 from "@/public/images/partner/3.png";
// import partner4 from "@/public/images/partner/4.png";
// import partner5 from "@/public/images/partner/5.png";
// import partner6 from "@/public/images/partner/6.png";
// import partner7 from "@/public/images/partner/7.png";
// import partner8 from "@/public/images/partner/8.png";
import HeaderTitle from "../HeaderTitle";
import { useGetOurClientListQuery } from "@/rtk/service/ourClientService";

export default function OurPartners() {
  const { data } = useGetOurClientListQuery();
  return (
    <Wrapper>
      <Container>
        <HeaderTitle text={`Our Clients`} className={"text-center"} />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {data?.data?.map((client) => {
            return (
              <div key={client.id}>
                <img
                  src={client.image_url}
                  alt="client"
                  className="w-full h-[100px] object-contain"
                />
              </div>
            );
          })}
        </div>
      </Container>
    </Wrapper>
  );
}
