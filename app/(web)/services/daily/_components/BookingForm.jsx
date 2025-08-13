"use client";
import React, { useState } from "react";
import { Button, DatePicker, Form, Input, Modal, Radio } from "antd";
import ConfirmModal from "./ConfirmModal";
import TransactionInputs from "@/app/_components/TransactionInputs";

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
const inOrOut = [
  {
    label: "In Dhaka",
    value: "inDhaka",
  },
  {
    label: "Out Dhaka",
    value: "outDhaka",
  },
];

export default function BookingForm({ dailyId, price, isOpen, handleClose }) {
  const [paymentMethod, setPaymentMethod] = useState();
  const [isConfirmModal, setIsConfirmModal] = useState(false);
  const [bookingData, setBookingData] = useState();

  const [form] = Form.useForm();

  function onFinish(values) {
    const formData = { ...values };

    formData.dailyId = dailyId;
    formData.price =
      values.inOrOut === "inDhaka" ? price.inSide : price.outSide;

    setBookingData(formData);
    setIsConfirmModal(true);
  }
  function handleCloseConfirmModal() {
    setIsConfirmModal(false);
    handleClose();
    form.resetFields();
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
              <div className="w-fit">
                <Form.Item
                  label="Choose your Transaction Method"
                  name="inOrOut"
                  rules={[
                    {
                      required: true,
                      message: "Please input your Destination",
                    },
                  ]}
                >
                  <Radio.Group block options={inOrOut} />
                </Form.Item>
              </div>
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

            <Button type="primary" htmlType="submit" className="w-full mt-1">
              Proceed
            </Button>
          </Form>
        </div>
      </Modal>
      {bookingData && (
        <ConfirmModal
          data={bookingData}
          handleClose={handleCloseConfirmModal}
          isConfirmModal={isConfirmModal}
          price={bookingData?.price}
        />
      )}
    </>
  );
}
