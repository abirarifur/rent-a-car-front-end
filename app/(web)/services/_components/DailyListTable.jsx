"use client";
import React, { useState } from "react";
import Wrapper from "../../../_components/Wrapper";
import Container from "../../../_components/Container";
import { Button } from "antd";
import { useGetWebDailyPriceListQuery } from "@/rtk/service/dailyService";
import HeaderTitle from "@/app/_components/HeaderTitle";
import BookingForm from "../daily/_components/BookingForm";
import DataTable from "@/app/_components/DataTable";

export default function DailyListTable() {
  const [isOpen, setIsOpen] = useState(false);
  const [dailyId, setDailyId] = useState(false);
  const [price, setPrice] = useState({
    inSide: 0,
    outSide: 0,
  });
  const { data: getAllData, isLoading } = useGetWebDailyPriceListQuery();

  const data = getAllData?.data;

  function openDBookingModal(data) {
    setIsOpen(true);
    setDailyId(data.id);
    setPrice({ inSide: data.in_dhaka, outSide: data.out_dhaka });
  }
  function handleClose() {
    setIsOpen(false);
    setDailyId();
  }

  const columns = [
    {
      title: "Car Type",
      dataIndex: "car_type",
      key: "car_type",
    },
    {
      title: "Car Name",
      dataIndex: "car_name",
      key: "car_name",
    },
    {
      title: "Model",
      dataIndex: "model",
      key: "model",
    },
    {
      title: "In Dhaka City",
      dataIndex: "in_dhaka",
      key: "in_dhaka",
    },
    {
      title: "Out Off Dhaka",
      dataIndex: "out_dhaka",
      key: "out_dhaka",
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
        <Button variant="outlined" onClick={() => openDBookingModal(recode)}>
          Book Now
        </Button>
      ),
    },
  ];
  return (
    <>
      <Wrapper>
        <Container>
          <div className="space-y-4">
            <HeaderTitle text={` `} />
            <h2 className="text-3xl md:text-5xl font-semibold text-center">
              Price List/Day (BDT) (Dhaka & Outside Dhaka)
            </h2>
            {/* <Table
              dataSource={data}
              columns={columns}
              scroll={{ x: 1000 }}
              loading={isLoading}
            /> */}
            <DataTable
              columns={columns}
              data={data}
              searchPlaceText={"search By car/car type"}
              loading={isLoading}
            />
          </div>
        </Container>
      </Wrapper>

      <BookingForm
        dailyId={dailyId}
        price={price}
        isOpen={isOpen}
        handleClose={handleClose}
      />
    </>
  );
}
