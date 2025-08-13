import Breadcrumbs from "@/app/_components/Breadcrumbs";
import React from "react";
import { CustomAnimation } from "@/app/_components/CustomAnimation";
import AirportListTable from "../_components/AirportListTable";

export default function page() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      <Breadcrumbs title={"Airport Price List"} />
      <CustomAnimation keyframesName={"slideUp"} cascade={true}>
        <AirportListTable />
      </CustomAnimation>
    </div>
  );
}
