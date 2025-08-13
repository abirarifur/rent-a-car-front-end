"use client";
import Wrapper from "@/app/_components/Wrapper";
import React, { useEffect, useState } from "react";
import PackageCard from "./PackageCard";
import { useGetWebPackageListQuery } from "@/rtk/service/packageService";

export default function PackageList({ showPackage }) {
  const { data } = useGetWebPackageListQuery();

  const [allPackages, setAllPackages] = useState([]);

  useEffect(() => {
    setAllPackages(data?.data);
  }, [data]);

  return (
    <Wrapper>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 xl:grid-cols-6 max-w-[1400px] w-full m-auto">
        {allPackages?.map((item) => {
          return (
            <div onClick={() => showPackage(item)} key={item.id}>
              <PackageCard data={item} />
            </div>
          );
        })}
      </div>
    </Wrapper>
  );
}
