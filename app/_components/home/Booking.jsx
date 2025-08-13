"use client";
import { Button, DatePicker, Form, Input, notification } from "antd";
import React from "react";
import Container from "../Container";
import Wrapper from "../Wrapper";
import { useCreateBookingMutation } from "@/rtk/service/bookingService";

export default function Booking() {
  const [createBooking, { isLoading }] = useCreateBookingMutation();
  const [form] = Form.useForm();

  function onFinish(values) {
    createBooking(values)
      .then((res) => {
        if (res.data.status === 201) {
          form.resetFields();
          return notification.success({
            message: "Your booking request has been sent successfully!",
            duration: 5,
          });
        } else {
          form.resetFields();
          throw new Error(res.message);
        }
      })
      .catch(() => {
        form.resetFields();
        return notification.error({ message: "Something Want Wrong!" });
      });
  }
  return (
    <Wrapper>
      <Container>
        <div className="p-4 md:p-10 m-auto bg-primary/10 space-y-5 rounded">
          <div>
            <h4 className="text-2xl">Book a Car</h4>
            <hr className="border border-primary" />
          </div>
          <div id="webChildWrap">
            <Form
              layout={"vertical"}
              requiredMark={false}
              form={form}
              onFinish={onFinish}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4">
                <Form.Item
                  label="Car Name"
                  name="car_name"
                  rules={[
                    {
                      required: true,
                      message: "Please input your car type!",
                    },
                  ]}
                >
                  <Input
                    type="text"
                    placeholder="Car Name"
                    className="w-full h-12"
                  />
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
                  label="Date"
                  name="date_time"
                  rules={[
                    {
                      required: true,
                      message: "Please input your Date!",
                    },
                  ]}
                >
                  <DatePicker className="w-full h-12" />
                </Form.Item>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 items-center">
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

                <Button
                  type="primary"
                  className="w-full mt-1"
                  loading={isLoading}
                  htmlType="submit"
                >
                  Submit
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </Container>
    </Wrapper>
  );
}
