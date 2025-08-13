"use client";
import CommonCard from "@/app/_components/cards/CommonCard";
import React, { useState } from "react";

import CarTypeList from "./CarTypeList";
import CarTypeForm from "./CarTypeForm";
import { useGetCarTypeListQuery } from "@/rtk/service/carTypeService";

export default function CarTypeContain() {
  const [open, setOpen] = useState(false);
  const [updateData, setUpdateData] = useState([]);
  const [isUpdateStatus, setIsUpdateStatus] = useState(false);
  const { data } = useGetCarTypeListQuery();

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
        title={"Car Type List"}
        btnTitle={"Add Car Type"}
        onClick={() => setOpen(true)}
      >
        <CarTypeList
          openCarForm={(val) => openCarFormHandler(val)}
          dataSource={data?.data}
        />
      </CommonCard>
      <CarTypeForm
        isOpen={open}
        onClose={handleClose}
        updateData={updateData}
        isUpdate={isUpdateStatus}
      />
    </div>
  );
}
