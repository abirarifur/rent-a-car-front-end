"use client";
import CommonCard from "@/app/_components/cards/CommonCard";
import React, { useState } from "react";
import MonthlyPriceList from "./MonthlyPriceList";
import MonthlyForm from "./MonthlyForm";
import { useGetMonthlyPriceListQuery } from "@/rtk/service/monthlyService";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setMonthlyPrice } from "@/rtk/features/priceAdd/monthlyPriceSlice";

export default function MonthlyContain() {
  const [open, setOpen] = useState(false);
  const [updateData, setUpdateData] = useState([]);
  const [isUpdateStatus, setIsUpdateStatus] = useState(false);
  const { data } = useGetMonthlyPriceListQuery();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setMonthlyPrice(data?.data));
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
        title={"Monthly Price List"}
        btnTitle={"Add Monthly"}
        onClick={() => setOpen(true)}
      >
        <MonthlyPriceList openMonthlyForm={(val) => setOpenDailyForm(val)} />
      </CommonCard>
      <MonthlyForm
        isOpen={open}
        onClose={handleClose}
        updateData={updateData}
        isUpdate={isUpdateStatus}
      />
    </div>
  );
}
