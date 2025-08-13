"use client";
import CommonCard from "@/app/_components/cards/CommonCard";
import React, { useState } from "react";

// import { useDispatch } from "react-redux";
// import { useGetDailyPriceListQuery } from "@/rtk/service/dailyService";
// import { useEffect } from "react";
// import { setDailyPrice } from "@/rtk/features/priceAdd/dailyPriceSlice";
import BookingList from "./BookingList";
import BookingDetails from "./BookingDetails";
import { useGetDivisionBookingListQuery } from "@/rtk/service/divisionBookingService";

export default function BookingContain() {
  const [open, setOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState();
  const { data, isLoading } = useGetDivisionBookingListQuery();

  // const dispatch = useDispatch();

  // useEffect(() => {
  //   dispatch(setDailyPrice(data));
  // }, [dispatch, data]);

  function openMessageModel(value) {
    setSelectedBooking(value);
    setOpen(true);
  }
  function handleClose() {
    setOpen(false);
  }
  return (
    <div>
      <CommonCard title={"Division Booking List"}>
        <BookingList
          openMessage={(val) => openMessageModel(val)}
          dataSource={data?.data}
          loading={isLoading}
        />
      </CommonCard>
      {selectedBooking && (
        <BookingDetails
          isOpen={open}
          onClose={handleClose}
          messageData={selectedBooking}
        />
      )}
    </div>
  );
}
