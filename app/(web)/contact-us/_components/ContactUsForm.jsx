"use client";
import HeaderTitle from "@/app/_components/HeaderTitle";
import { useCreateContactUsMutation } from "@/rtk/service/contactUsService";
import { Button, Form, Input, notification } from "antd";
import TextArea from "antd/es/input/TextArea";
import React from "react";

export default function ContactUsForm() {
  const [createContact] = useCreateContactUsMutation();
  const [form] = Form.useForm();

  function onFinish(values) {
    createContact(values)
      .then((res) => {
        if (res.data.status === "success") {
          form.resetFields();
          return notification.success({
            message: "Your message has been sent successfully!",
            duration: 2,
          });
        } else {
          form.resetFields();
          throw new Error(res.message);
        }
      })
      .catch((err) => {
        form.resetFields();
        return notification.error({ message: err.message });
      });
  }

  return (
    <div className="space-y-4">
      <HeaderTitle text={`Get in touch`} />

      <Form
        layout={"vertical"}
        requiredMark={false}
        onFinish={onFinish}
        form={form}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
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
            <Input
              type="text"
              placeholder="Your Name"
              className="w-full h-12"
            />
          </Form.Item>
          <Form.Item
            label="Phone"
            name="phone"
            rules={[
              {
                required: true,
                message: "Please input your Phone!",
              },
            ]}
          >
            <Input type="number" placeholder="Phone" className="w-full h-12" />
          </Form.Item>
          <Form.Item
            label="Subject"
            name="subject"
            rules={[
              {
                required: true,
                message: "Please input your Subject!",
              },
            ]}
          >
            <Input type="text" placeholder="Subject" className="w-full h-12" />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              {
                required: true,
                message: "Please input your Email!",
              },
            ]}
          >
            <Input
              type="email"
              placeholder="Your Email"
              className="w-full h-12"
            />
          </Form.Item>
        </div>
        <Form.Item
          label="Message"
          name="message"
          rules={[
            {
              required: true,
              message: "Please input your Message!",
            },
          ]}
        >
          <TextArea placeholder="Your Message" className="w-full" rows={5} />
        </Form.Item>

        <Button type="primary" htmlType="submit" className="w-full mt-1">
          Submit
        </Button>
      </Form>
    </div>
  );
}
