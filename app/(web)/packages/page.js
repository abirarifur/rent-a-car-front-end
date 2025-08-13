import React from "react";
import Breadcrumbs from "@/app/_components/Breadcrumbs";
import ChildWrap from "@/app/_components/ChildWrap";
import PackageContainer from "./_components/PackageContainer";
import { CustomAnimation } from "@/app/_components/CustomAnimation";

export default function page() {
  return (
    <div className="min-h-[50vh]">
      <Breadcrumbs title={"Our Popular Packages"} />
      <ChildWrap>
        <CustomAnimation keyframesName={"slideUp"} cascade={true}>
          <PackageContainer />
        </CustomAnimation>
      </ChildWrap>
    </div>
  );
}
