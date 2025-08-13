"use client";
import React, { useState } from "react";
import { Button, DatePicker, Form, Input, Modal, Radio } from "antd";
import ConfirmModal from "./ConfirmModal";
import TransactionInputs from "@/app/_components/TransactionInputs";
import PickAndDorpInputs from "@/app/_components/PickAndDropInputs";
import { useSelector } from "react-redux";

const options = [
  {
    label: "Bkash",
    value: "bkash",
  },
  {
    label: "Nagad",
    value: "nagad",
  },
  {
    label: "Cash",
    value: "cash",
  },
];

export default function BookingForm({
  selectedData,
  selectedLocationData,
  isOpen,
  handleClose,
}) {
  const [paymentMethod, setPaymentMethod] = useState();
  const [isConfirmModal, setIsConfirmModal] = useState(false);
  const [bookingData, setBookingData] = useState();
  const carType = useSelector((state) => state.carType);
  const [form] = Form.useForm();

  function onFinish(values) {
    const carTypeOne = carType.find(
      (item) => item.id === selectedData.car_type
    );

    const formData = { ...values };
    formData.division = selectedLocationData.division;
    formData.district = selectedLocationData.district;
    formData.car_name = selectedData.carName;
    formData.car_type = carTypeOne.title;
    formData.price =
      values.pick_and_drop === "Pick And Drop"
        ? parseInt(selectedData.price * 2)
        : parseInt(selectedData.price);
    const date = selectedData.model.map((item) => new Date(item).getFullYear());
    formData.model = date.join("-");

    // formData.dailyId = dailyId;

    setBookingData(formData);
    setIsConfirmModal(true);
  }
  function handleCloseConfirmModal() {
    setIsConfirmModal(false);
    handleClose();
    setPaymentMethod();
    form.resetFields();
  }
  function handleCloseOnlyConfirmModal() {
    setIsConfirmModal(false);
  }

  return (
    <>
      <Modal
        title="Package Details"
        centered
        open={isOpen}
        onCancel={handleClose}
        width={1000}
        footer={false}
      >
        <div className="w-12/12 m-auto space-y-6 p-5 border rounded-10 shadow bg-primary/10">
          <h2 className="text-xl md:text-2xl font-semibold">
            Booked Car For Your Destination
          </h2>
          <Form
            layout={"vertical"}
            requiredMark={false}
            onFinish={onFinish}
            form={form}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4">
              <Form.Item
                label="Your Name"
                name="name"
                rules={[
                  {
                    required: true,
                    message: "Please input your Name!",
                  },
                ]}
              >
                <Input placeholder="Name" className="w-full h-12" />
              </Form.Item>
              <Form.Item
                label="Your Phone"
                name="phone"
                rules={[
                  {
                    required: true,
                    message: "Please input your Phone!",
                  },
                ]}
              >
                <Input placeholder="Phone" className="w-full h-12" />
              </Form.Item>
              <Form.Item label="Your Email (optional)" name="email">
                <Input placeholder="Email" className="w-full h-12" />
              </Form.Item>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4">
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

            <div className="w-fit">
              <Form.Item
                label="Choose your Transaction Method"
                name="transaction_method"
                rules={[
                  {
                    required: true,
                    message: "Please input your Transaction Method!",
                  },
                ]}
              >
                <Radio.Group
                  block
                  options={options}
                  defaultValue="Bkash"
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
      </Modal>
      {bookingData && (
        <ConfirmModal
          data={bookingData}
          handleOnSubmit={handleCloseConfirmModal}
          handleClose={handleCloseOnlyConfirmModal}
          isConfirmModal={isConfirmModal}
        />
      )}
    </>
  );
}
