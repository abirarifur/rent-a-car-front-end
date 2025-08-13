"use client";
import CommonCard from "@/app/_components/cards/CommonCard";
import React, { useState } from "react";

import OurClientsList from "./OurClientsList";
import OurClientsForm from "./OurClientsForm";
import { useGetOurClientListQuery } from "@/rtk/service/ourClientService";

export default function CarContain() {
  const [open, setOpen] = useState(false);
  const [updateData, setUpdateData] = useState([]);
  const [isUpdateStatus, setIsUpdateStatus] = useState(false);
  const { data } = useGetOurClientListQuery();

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
        title={"Our Client List"}
        btnTitle={"Add Client"}
        onClick={() => setOpen(true)}
      >
        <OurClientsList
          openCarForm={(val) => openCarFormHandler(val)}
          dataSource={data?.data}
        />
      </CommonCard>
      <OurClientsForm
        isOpen={open}
        onClose={handleClose}
        updateData={updateData}
        isUpdate={isUpdateStatus}
      />
    </div>
  );
}
