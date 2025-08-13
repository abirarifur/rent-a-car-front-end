"use client";
import Breadcrumbs from "@/app/_components/Breadcrumbs";
import React from "react";
import DivisionListTable from "../_components/DivisionListTable";
import { CustomAnimation } from "@/app/_components/CustomAnimation";
import { useSelector } from "react-redux";

export default function Page() {
  const carType = useSelector((state) => state.carType);
  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      <Breadcrumbs title={"Division Wise"} />
      <CustomAnimation keyframesName={"slideUp"} cascade={true}>
        <DivisionListTable carType={carType} />
      </CustomAnimation>
    </div>
  );
}
