"use client";
import React, { useState } from "react";
import Wrapper from "../../../_components/Wrapper";
import Container from "../../../_components/Container";
import { Button } from "antd";
// import HeaderTitle from "@/app/_components/HeaderTitle";
import { useGetWebAirportPriceListQuery } from "@/rtk/service/airportService";
import DataTable from "@/app/_components/DataTable";
import BookingForm from "../airport/_components/BookingForm";

export default function AirportListTable() {
  const [isOpen, setIsOpen] = useState(false);
  const [airportId, setAirportId] = useState(false);
  const [price, setPrice] = useState(0);
  const { data: getAllData, isLoading } = useGetWebAirportPriceListQuery();

  const data = getAllData?.data;

  function openDBookingModal(data) {
    setIsOpen(true);
    setAirportId(data.id);
    setPrice(data.price);
  }
  function handleClose() {
    setIsOpen(false);
    setAirportId();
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
      title: "Price",
      dataIndex: "price",
      key: "price",
    },

    {
      title: "From",
      dataIndex: "from",
      key: "from",
    },
    {
      title: "Destination",
      dataIndex: "destination",
      key: "destination",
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
            {/* <HeaderTitle text={` `} /> */}
            <h2 className="text-3xl md:text-5xl font-semibold text-center">
              Price List of Airport To Destination
            </h2>
            <DataTable
              columns={columns}
              data={data}
              loading={isLoading}
              searchPlaceText="Search by car name / car type / Destination"
            />
            {/* <Table
              dataSource={data}
              columns={columns}
              scroll={{ x: 1000 }}
              loading={isLoading}
            /> */}
          </div>
        </Container>
      </Wrapper>

      <BookingForm
        airportId={airportId}
        price={price}
        isOpen={isOpen}
        handleClose={handleClose}
      />
    </>
  );
}
