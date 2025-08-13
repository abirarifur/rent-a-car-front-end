"use client";
import CommonCard from "@/app/_components/cards/CommonCard";
import React, { useState } from "react";

import AirportPriceList from "./AirportPriceList";
import AirportForm from "./AirportForm";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { setDailyPrice } from "@/rtk/features/priceAdd/dailyPriceSlice";
import { useGetAirportPriceListQuery } from "@/rtk/service/airportService";

export default function DailyContain() {
  const [open, setOpen] = useState(false);
  const [updateData, setUpdateData] = useState([]);
  const [isUpdateStatus, setIsUpdateStatus] = useState(false);
  const { data } = useGetAirportPriceListQuery();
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
        title={"Airport Price List"}
        btnTitle={"Add Price"}
        onClick={() => setOpen(true)}
      >
        <AirportPriceList openDailyForm={(val) => setOpenDailyForm(val)} />
      </CommonCard>
      <AirportForm
        isOpen={open}
        onClose={handleClose}
        updateData={updateData}
        isUpdate={isUpdateStatus}
      />
    </div>
  );
}
