"use client";
import CommonCard from "@/app/_components/cards/CommonCard";
import React, { useState } from "react";

// import { useDispatch } from "react-redux";
// import { useGetDailyPriceListQuery } from "@/rtk/service/dailyService";
// import { useEffect } from "react";
// import { setDailyPrice } from "@/rtk/features/priceAdd/dailyPriceSlice";
import ContactMessage from "./ContactMessage";
import ContactMessageList from "./ContactMessageList";
import { useGetContactUsListQuery } from "@/rtk/service/contactUsService";

export default function ContactContain() {
  const [open, setOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    updatedAt: "",
  });

  const { data } = useGetContactUsListQuery();
  const contactData = data?.data || [];

  // const dispatch = useDispatch();

  // useEffect(() => {
  //   dispatch(setDailyPrice(data));
  // }, [dispatch, data]);

  function openMessageModel(value) {
    setSelectedMessage(value);
    setOpen(true);
  }
  function handleClose() {
    setOpen(false);
  }
  return (
    <div>
      <CommonCard title={"Message List"}>
        <ContactMessageList
          openMessage={(val) => openMessageModel(val)}
          dataSource={contactData}
        />
      </CommonCard>
      <ContactMessage
        isOpen={open}
        onClose={handleClose}
        messageData={selectedMessage}
      />
    </div>
  );
}
