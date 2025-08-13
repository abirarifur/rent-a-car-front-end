"use client";
import React from "react";
import CarCard from "../cards/CarCard";
import Container from "../Container";
import Wrapper from "../Wrapper";
import { FaArrowRight } from "react-icons/fa6";
import HeaderTitle from "../HeaderTitle";
import { useSelector } from "react-redux";
import Link from "next/link";

export default function Cars() {
  const cars = useSelector((state) => state.cars);
  return (
    <Wrapper>
      <Container>
        <div className="space-y-4">
          <HeaderTitle text={`Our Cars`} className={"text-center"} />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {cars.map((car) => {
              return <CarCard key={car.id} data={car} />;
            })}
          </div>
        </div>
        <div className="hover:text-white border text-xl font-bold text-center flex justify-center items-center gap-2 w-fit m-auto group cursor-pointer hover:bg-primary/30 px-4 py-2 mt-10 rounded-md transition duration-300">
          <Link href={"/vehicles"}>
            <p>See More Cars</p>
          </Link>
          <FaArrowRight className="group-hover:translate-x-2 group-hover:text-white transition duration-300" />
        </div>
      </Container>
    </Wrapper>
  );
}
