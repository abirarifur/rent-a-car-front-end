"use client";
import React, { useState } from "react";
import Wrapper from "../../../_components/Wrapper";
import Container from "../../../_components/Container";
import { Button, DatePicker, Form, Input, Radio, Select } from "antd";
import ConfirmModal from "./ConfirmModal";
import { useSelector } from "react-redux";
import { IoIosArrowDown } from "react-icons/io";
import TransactionInputs from "@/app/_components/TransactionInputs";
import PickAndDorpInputs from "@/app/_components/PickAndDropInputs";
import { useLazyGetCarListWithCarTypeIdQuery } from "@/rtk/service/carService";

const options = [
  {
    label: "Cash",
    value: "cash",
  },
];

export default function BookingForm() {
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [isConfirmModal, setIsConfirmModal] = useState(false);
  const [carList, setCarList] = useState([]);
  const [bookingData, setBookingData] = useState();
  const carType = useSelector((state) => state.carType);

  const [getCarByType] = useLazyGetCarListWithCarTypeIdQuery();

  const [form] = Form.useForm();

  function onFinish(values) {
    const carTypeOne = carType.find((item) => item.id === values.car_type);

    const formData = { ...values };
    formData.car_type = carTypeOne ? carTypeOne.title : values.car_type;
    formData.transaction_method = paymentMethod;

    setBookingData(formData);
    setIsConfirmModal(true);
  }

  function handleCloseConfirmModal() {
    setIsConfirmModal(false);
    setPaymentMethod();
    form.resetFields();
  }
  function handleCloseOnlyConfirmModal() {
    setIsConfirmModal(false);
  }

  async function getCar(car) {
    const res = await getCarByType(car);
    setCarList(res.data.data);
  }

  return (
    <Wrapper>
      <Container>
        <div className="w-11/12 md:w-8/12 m-auto space-y-6 p-5 border rounded-10 shadow bg-primary/10">
          <h2 className="text-xl md:text-2xl font-semibold">
            Booked Car For Your Destination
          </h2>
          <Form
            layout={"vertical"}
            requiredMark={false}
            onFinish={onFinish}
            form={form}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Form.Item
                label="Select a car type"
                name="car_type"
                rules={[
                  {
                    required: true,
                    message: "Please input your car type!",
                  },
                ]}
              >
                <Select
                  showSearch
                  placeholder="Select a Division"
                  optionFilterProp="children"
                  // filterOption={filterOption}
                  onSelect={getCar}
                  suffixIcon={<IoIosArrowDown className="text-xl" />}
                  options={carType.map((car) => ({
                    value: car.id,
                    label: car.title,
                  }))}
                />
              </Form.Item>
              <Form.Item
                label="Select a car Name"
                name="car_name"
                rules={[
                  {
                    required: true,
                    message: "Please input your car name!",
                  },
                ]}
              >
                <Select
                  showSearch
                  placeholder="Select a Car"
                  optionFilterProp="children"
                  // filterOption={filterOption}
                  suffixIcon={<IoIosArrowDown className="text-xl" />}
                  options={carList.map((car) => ({
                    value: car.title,
                    label: car.title,
                  }))}
                />
              </Form.Item>
              <Form.Item
                label="Name"
                name="name"
                rules={[
                  {
                    required: true,
                    message: "Please input your name!",
                  },
                ]}
              >
                <Input type="text" placeholder="Name" className="w-full h-12" />
              </Form.Item>
              <Form.Item
                label="Phone"
                name="phone"
                rules={[
                  {
                    required: true,
                    message: "Please input your car type!",
                  },
                ]}
              >
                <Input
                  type="number"
                  placeholder="Phone"
                  className="w-full h-12"
                />
              </Form.Item>
              <Form.Item
                label="Email"
                name="email"
                // rules={[
                //   {
                //     required: true,
                //     message: "Please input your Email!",
                //   },
                // ]}
              >
                <Input
                  type="text"
                  placeholder="Email"
                  className="w-full h-12"
                />
              </Form.Item>
              <Form.Item
                label="Date"
                name="date_time"
                rules={[
                  {
                    required: true,
                    message: "Please input your Date!",
                  },
                ]}
              >
                <DatePicker
                  className="w-full h-12"
                  showTime={{
                    format: "YYYY-MM-DD HH:mm",
                  }}
                />
              </Form.Item>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <Form.Item
                label="Pickup Location"
                name="pickup_point"
                rules={[
                  {
                    required: true,
                    message: "Please input your Pick-up!",
                  },
                ]}
              >
                <Input
                  type="text"
                  placeholder="Pick-up"
                  className="w-full h-12"
                />
              </Form.Item>
              <Form.Item
                label="Destination"
                name="drop_point"
                rules={[
                  {
                    required: true,
                    message: "Please input your Destination!",
                  },
                ]}
              >
                <Input
                  type="text"
                  placeholder="Destination"
                  className="w-full h-12"
                />
              </Form.Item>
            </div>

            <div className="w-fit">
              <Form.Item
                label="Choose your Transaction Method"
                name="transaction_method"
                // rules={[
                //   {
                //     required: true,
                //     message: "Please input your Transaction Method!",
                //   },
                // ]}
              >
                <Radio.Group
                  options={options}
                  defaultValue="cash"
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
              </Form.Item>
            </div>

            {paymentMethod && paymentMethod !== "cash" && (
              <TransactionInputs transactionMethod={paymentMethod} />
            )}
            <PickAndDorpInputs />

            <Button type="primary" htmlType="submit" className="w-full mt-1">
              Proceed
            </Button>
          </Form>
        </div>
      </Container>

      <ConfirmModal
        data={bookingData}
        handleOnSubmit={handleCloseConfirmModal}
        handleClose={handleCloseOnlyConfirmModal}
        isConfirmModal={isConfirmModal}
      />
    </Wrapper>
  );
}
