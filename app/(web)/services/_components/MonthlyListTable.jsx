"use client";
import React, { useState } from "react";
import Container from "../../../_components/Container";
import { Button } from "antd";
import { useGetWebMonthlyPriceListQuery } from "@/rtk/service/monthlyService";
import HeaderTitle from "@/app/_components/HeaderTitle";
import BookingForm from "../monthly/_components/BookingForm";
import DataTable from "@/app/_components/DataTable";

export default function MonthlyListTable() {
  const [isOpen, setIsOpen] = useState(false);
  const [monthlyId, setMonthlyId] = useState(false);
  const [price, setPrice] = useState(0);
  const { data: getAllData, isLoading } = useGetWebMonthlyPriceListQuery();

  const data = getAllData?.data;

  function openMBookingModal(data) {
    setIsOpen(true);
    setMonthlyId(data.id);
    setPrice(data.rent);
  }
  function handleClose() {
    setIsOpen(false);
    setMonthlyId();
  }

  const columns = [
    {
      title: "Car Name",
      dataIndex: "car_name",
      key: "car_name",
    },
    {
      title: "Modal",
      dataIndex: "model",
      key: "model",
    },
    {
      title: "Rent",
      dataIndex: "rent",
      key: "rent",
    },
    {
      title: "Driver Allowances(OT Per Hour)",
      dataIndex: "d_allowance_hour",
      key: "d_allowance_hour",
    },
    {
      title: "Driver Allowances(Holiday)",
      dataIndex: "d_allowance_Holiday",
      key: "d_allowance_Holiday",
    },
    {
      title: "C.N.G Per Km.",
      dataIndex: "cng_per_km",
      key: "cng_per_km",
    },
    {
      title: "Octane/Petrol Per Km.",
      dataIndex: "octane_per_km",
      key: "octane_per_km",
    },
    {
      title: "Action",
      key: "id",
      render: (recode) => (
        <Button variant="outlined" onClick={() => openMBookingModal(recode)}>
          Book Now
        </Button>
      ),
    },
  ];
  return (
    <>
      <Container>
        <div className="flex flex-col space-y-4">
          <HeaderTitle text={`Price List/Month (BDT)`} />
          {/* <Table dataSource={data} columns={columns} loading={isLoading} /> */}
          <DataTable
            columns={columns}
            data={data}
            searchPlaceText={"search By car/car type"}
            loading={isLoading}
          />
        </div>
      </Container>
      <BookingForm
        monthlyId={monthlyId}
        price={price}
        isOpen={isOpen}
        handleClose={handleClose}
      />
    </>
  );
}
