import React, { Suspense } from "react";
import { CustomAnimation } from "@/app/_components/CustomAnimation";
import Breadcrumbs from "@/app/_components/Breadcrumbs";
import VehiclesContainer from "./_components/VehiclesContainer";

export default function page() {
  return (
    <div className="min-w-[50vh]">
      <Breadcrumbs title={"Our Vehicles"} />
      <CustomAnimation keyframesName={"slideUp"} cascade={true}>
        <Suspense fallback={<div>Loading...</div>}>
          <VehiclesContainer />
        </Suspense>
      </CustomAnimation>
    </div>
  );
}
