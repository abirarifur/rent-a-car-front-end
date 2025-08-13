"use client";
import CommonCard from "@/app/_components/cards/CommonCard";
import React, { useState } from "react";

import CarList from "./CarList";
import CarForm from "./CarForm";
import { useGetCarListQuery } from "@/rtk/service/carService";

export default function CarContain() {
  const [open, setOpen] = useState(false);
  const [updateData, setUpdateData] = useState([]);
  const [isUpdateStatus, setIsUpdateStatus] = useState(false);
  const { data } = useGetCarListQuery();

  function openCarFormHandler(value) {
    setUpdateData(value);
    setOpen(true);
    setIsUpdateStatus(true);
  }
  function handleClose() {
    setOpen(false);
    setIsUpdateStatus(false);
    setUpdateData([]);
  }
  return (
    <div>
      <CommonCard
        title={"Car List"}
        btnTitle={"Add Car"}
        onClick={() => setOpen(true)}
      >
        <CarList
          openCarForm={(val) => openCarFormHandler(val)}
          dataSource={data?.data}
        />
      </CommonCard>
      <CarForm
        isOpen={open}
        onClose={handleClose}
        updateData={updateData}
        isUpdate={isUpdateStatus}
      />
    </div>
  );
}
