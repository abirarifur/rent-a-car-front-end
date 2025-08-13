import Breadcrumbs from "@/app/_components/Breadcrumbs";
import Wrapper from "@/app/_components/Wrapper";
import React from "react";
import MonthlyListTable from "../_components/MonthlyListTable";
import MonthlyDetails from "../_components/MonthlyDetails";
import { CustomAnimation } from "@/app/_components/CustomAnimation";

export default function page() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      <Breadcrumbs title={"Monthly Price List"} />
      <Wrapper>
        <CustomAnimation keyframesName={"slideUp"} cascade={true}>
          <MonthlyListTable />
        </CustomAnimation>
        <CustomAnimation keyframesName={"slideUp"} cascade={true}>
          <MonthlyDetails />
        </CustomAnimation>
      </Wrapper>
    </div>
  );
}
