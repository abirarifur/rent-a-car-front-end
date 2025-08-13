"use client";
import React from "react";
import TopCard from "./TopCard";
import { useGetDashboardDataQuery } from "@/rtk/service/dashboardService";

export default function TopSection() {
  const { data } = useGetDashboardDataQuery();

  return (
    <div className="grid grid-col-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <TopCard title="Total Daily" count={data?.data[0]} />
      <TopCard title="Total Monthly" count={data?.data[1]} />
      <TopCard title="Total Division" count={data?.data[2]} />
      <TopCard
        title="Total All"
        count={
          data?.data[0] || data?.data[1] || data?.data[2]
            ? data?.data[0] + data?.data[1] + data?.data[2]
            : 0
        }
      />
    </div>
  );
}
