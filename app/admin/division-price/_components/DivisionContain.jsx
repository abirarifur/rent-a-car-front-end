"use client";
import CommonCard from "@/app/_components/cards/CommonCard";
import React, { useState, useEffect } from "react";
import DivisionPriceList from "./DivisionPriceList";
import DivisionForm from "./DivisionForm";
import { useGetDivisionPriceListQuery } from "@/rtk/service/divisionService";
import { useDispatch } from "react-redux";
import { setDivisionPrice } from "@/rtk/features/priceAdd/divisionPriceSlice";

export default function DivisionContain() {
  const [open, setOpen] = useState(false);
  const [updateData, setUpdateData] = useState([]);
  const [isUpdateStatus, setIsUpdateStatus] = useState(false);
  const { data } = useGetDivisionPriceListQuery();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setDivisionPrice(data?.data));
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
        title={"Division Price List"}
        btnTitle={"Add Division"}
        onClick={() => setOpen(true)}
      >
        <DivisionPriceList openMonthlyForm={(val) => setOpenDailyForm(val)} />
      </CommonCard>
      <DivisionForm
        isOpen={open}
        onClose={handleClose}
        updateData={updateData}
        isUpdate={isUpdateStatus}
      />
    </div>
  );
}
