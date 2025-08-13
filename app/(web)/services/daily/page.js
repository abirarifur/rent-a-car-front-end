import Breadcrumbs from "@/app/_components/Breadcrumbs";
import React from "react";
import DailyListTable from "../_components/DailyListTable";
import { CustomAnimation } from "@/app/_components/CustomAnimation";

export default function page() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      <Breadcrumbs title={"Daily Price List"} />
      <CustomAnimation keyframesName={"slideUp"} cascade={true}>
        <DailyListTable />
      </CustomAnimation>
    </div>
  );
}
