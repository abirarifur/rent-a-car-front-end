"use client";
import CommonCard from "@/app/_components/cards/CommonCard";
import React, { useState } from "react";

import PackageForm from "./PackageForm";
import PackageList from "./PackageList";
import { useGetPackageListQuery } from "@/rtk/service/packageService";

export default function PackageContain() {
  const [open, setOpen] = useState(false);
  const [updateData, setUpdateData] = useState([]);
  const [isUpdateStatus, setIsUpdateStatus] = useState(false);
  const { data } = useGetPackageListQuery();

  function openPackageFormHandler(value) {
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
        title={"Package List"}
        btnTitle={"Add Package"}
        onClick={() => setOpen(true)}
      >
        <PackageList
          openPackageForm={(val) => openPackageFormHandler(val)}
          dataSource={data?.data}
        />
      </CommonCard>
      <PackageForm
        isOpen={open}
        onClose={handleClose}
        updateData={updateData}
        isUpdate={isUpdateStatus}
      />
    </div>
  );
}
