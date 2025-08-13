"use client";
import CommonCard from "@/app/_components/cards/CommonCard";
import React, { useState } from "react";

import HeroSliderList from "./HeroSliderList";
import HeroSliderForm from "./HeroSliderForm";
import { useGetHeroSliderListQuery } from "@/rtk/service/heroSliderService";

export default function HeroSliderContain() {
  const [open, setOpen] = useState(false);
  const [updateData, setUpdateData] = useState([]);
  const [isUpdateStatus, setIsUpdateStatus] = useState(false);
  const { data } = useGetHeroSliderListQuery();

  function openHeroSliderFormHandler(value) {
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
        title={"Hero Slider List"}
        btnTitle={"Add Slider"}
        onClick={() => setOpen(true)}
      >
        <HeroSliderList
          openHeroSliderForm={(val) => openHeroSliderFormHandler(val)}
          dataSource={data?.data}
        />
      </CommonCard>
      <HeroSliderForm
        isOpen={open}
        onClose={handleClose}
        updateData={updateData}
        isUpdate={isUpdateStatus}
      />
    </div>
  );
}
