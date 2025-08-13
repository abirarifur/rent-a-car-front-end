"use client";
import React, { useEffect, useState } from "react";
import Wrapper from "../../../_components/Wrapper";
import Container from "../../../_components/Container";
import { Button, Form, Select } from "antd";
import ChildWrap from "@/app/_components/ChildWrap";
// import {
//   bangladeshDivisionsAndDistricts,
//   divisionsData,
// } from "/data/divisionData";
import { IoIosArrowDown } from "react-icons/io";
import { useLazyGetDivisionPriceSearchQuery } from "@/rtk/service/divisionService";
import BookingForm from "../division/_components/BookingForm";
import {
  bangladeshDivisionsAndDistricts,
  divisionsData,
} from "@/app/_assets/data/divisionData";
import DataTable from "@/app/_components/DataTable";
import { useSelector } from "react-redux";

export default function DivisionListTable() {
  const [isOpen, setIsOpen] = useState(false);
  const [carTypeList, setCarTypeList] = useState([]);
  const [selectedData, setSelectedData] = useState();
  const [form] = Form.useForm();
  const carType = useSelector((state) => state.carType);

  const [selectedDivision, setSelectedDivision] = useState();
  const [divisionWiseData, setDivisionWiseData] = useState([]);
  const [selectedLocationData, setSelectedLocationData] = useState();

  const [trigger, { isLoading }] = useLazyGetDivisionPriceSearchQuery();

  useEffect(() => {
    setCarTypeList(carType);
  }, [carType]);

  function openDBookingModal(data) {
    setIsOpen(true);
    setSelectedData(data);
  }
  function handleClose() {
    setIsOpen(false);
    setSelectedData();
  }

  function getDivision(val) {
    const data = bangladeshDivisionsAndDistricts;
    setSelectedDivision(data[val]);
  }

  async function onFinish(values) {
    setSelectedLocationData(values);

    const { data } = await trigger(values);
    if (data?.data.length) {
      const parseData =
        data && !data?.data?.status
          ? JSON.parse(data?.data[0]?.price_list)
          : [];
      setDivisionWiseData(parseData);
    }
  }

  const columns = [
    {
      title: "Car Type",
      key: "car_type",
      render: (recode) => {
        const data = carTypeList.find(
          (carT) => carT.id === Number(recode.car_type)
        );
        return data.title;
      },
    },
    {
      title: "Car Name",
      dataIndex: "carName",
      key: "carName",
    },
    {
      title: "Model",
      key: "model",
      render: (recode) => {
        const date = recode.model.map((item) => new Date(item).getFullYear());
        return date.join("-");
      },
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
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
          <ChildWrap>
            <div className="space-y-4">
              <div className="flex flex-col gap-4 items-center">
                <h2 className="text-3xl md:text-5xl font-semibold text-center">
                  Please Select Division and District
                </h2>
                <div className="flex w-10/12 md:w-6/12">
                  <Form
                    name="listingForSell"
                    layout="vertical"
                    className="login-form w-full"
                    onFinish={onFinish}
                    requiredMark={false}
                    form={form}
                  >
                    <div className="grid gird-cols-1 sm:grid-cols-3 gap-x-4 w-full">
                      <Form.Item
                        name="division"
                        rules={[
                          {
                            required: true,
                            message: "Please input your division!",
                          },
                        ]}
                      >
                        <Select
                          showSearch
                          placeholder="Select a Division"
                          optionFilterProp="children"
                          // filterOption={filterOption}
                          onChange={(value) => getDivision(value)}
                          suffixIcon={<IoIosArrowDown className="text-xl" />}
                          options={divisionsData}
                        />
                      </Form.Item>
                      <Form.Item
                        name="district"
                        rules={[
                          {
                            required: true,
                            message: "Please input your district!",
                          },
                        ]}
                      >
                        <Select
                          showSearch
                          placeholder="Select a District"
                          optionFilterProp="children"
                          // filterOption={filterOption}
                          // onChange={(value) => setListingType(value)}
                          suffixIcon={<IoIosArrowDown className="text-xl" />}
                          options={selectedDivision}
                        />
                      </Form.Item>
                      <Form.Item>
                        <Button
                          type="primary"
                          htmlType="submit"
                          className="w-full"
                        >
                          Search
                        </Button>
                      </Form.Item>
                    </div>
                  </Form>
                </div>
              </div>
              <h2 className="text-3xl font-semibold text-center">
                Price List/Day (BDT)
              </h2>
              <div className="border p-4 shadow rounded ">
                {/* <Table
                  dataSource={divisionWiseData}
                  columns={columns}
                  scroll={{ x: 1000 }}
                  loading={isLoading}
                /> */}
                <DataTable
                  columns={columns}
                  data={divisionWiseData}
                  loading={isLoading}
                  searchPlaceText={"search by car name"}
                />
              </div>
            </div>
          </ChildWrap>
        </Container>
      </Wrapper>
      <BookingForm
        selectedData={selectedData}
        isOpen={isOpen}
        handleClose={handleClose}
        selectedLocationData={selectedLocationData}
      />
    </>
  );
}
