"use client";
import CommonCard from "@/app/_components/cards/CommonCard";
import React, { useState } from "react";

import DailyPriceList from "./DailyPriceList";
import DailyForm from "./DailyForm";
import { useDispatch } from "react-redux";
import { useGetDailyPriceListQuery } from "@/rtk/service/dailyService";
import { useEffect } from "react";
import { setDailyPrice } from "@/rtk/features/priceAdd/dailyPriceSlice";

export default function DailyContain() {
  const [open, setOpen] = useState(false);
  const [updateData, setUpdateData] = useState([]);
  const [isUpdateStatus, setIsUpdateStatus] = useState(false);
  const { data } = useGetDailyPriceListQuery();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setDailyPrice(data));
  }, [dispatch, data]);

  function setOpenDailyForm(value) {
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
        title={"Daily Price List"}
        btnTitle={"Add Price"}
        onClick={() => setOpen(true)}
      >
        <DailyPriceList openDailyForm={(val) => setOpenDailyForm(val)} />
      </CommonCard>
      <DailyForm
        isOpen={open}
        onClose={handleClose}
        updateData={updateData}
        isUpdate={isUpdateStatus}
      />
    </div>
  );
}
