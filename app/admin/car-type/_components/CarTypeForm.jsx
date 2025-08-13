/* eslint-disable no-unsafe-optional-chaining */
"use client";
import {
  useCreateCarTypeMutation,
  useUpdateCarTypeMutation,
} from "@/rtk/service/carTypeService";

import { Button, Form, Input, Modal, notification, Space } from "antd";
import { useEffect, useState } from "react";

export default function CarTypeForm({ isOpen, onClose, isUpdate, updateData }) {
  const [form] = Form.useForm();
  const [addCar] = useCreateCarTypeMutation();
  const [updateCar] = useUpdateCarTypeMutation();
  const [updateId, setUpdateId] = useState();
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    setUpdateId(updateData.id);
    isUpdate === true
      ? form.setFieldsValue({
          title: updateData?.title,
        })
      : form.resetFields();
  }, [updateData, form, isUpdate]);

  function handleClose() {
    form.resetFields();
    onClose();
  }

  async function onFinish(values) {
    setLoader(true);
    try {
      // let data;
      const form = new FormData();

      if (isUpdate === true) {
        form.append("_method", "PATCH");
      }
      form.append("title", values.title);

      if (isUpdate === true) {
        await updateCar({ updateId, form });
      } else {
        await addCar(form);
      }

      setLoader(false);
      onClose();
      return notification.success({
        message: "Success",
        description: "Data save successfully.",
      });
    } catch (error) {
      setLoader(false);
      onClose();
      return notification.error({
        message: "Error",
        description: error.message || "An error occurred while updating data.",
      });
    }
  }

  function handleOnClose() {
    form.resetFields();
    onClose();
  }

  return (
    <Modal
      title="Add Car"
      centered
      open={isOpen}
      onCancel={handleOnClose}
      width={1000}
      footer={false}
    >
      <Form
        name="listingForSell"
        layout="vertical"
        className="login-form"
        onFinish={onFinish}
        requiredMark={false}
        form={form}
      >
        <div className={"grid grid-col-1 gap-x-5"}>
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: "Please Enter a Division!" }]}
          >
            <Input placeholder="Title" />
          </Form.Item>
        </div>

        <Form.Item className="m-0 pt-6">
          <Space>
            <Button htmlType="button" onClick={handleClose}>
              Close
            </Button>
            <Button type="primary" htmlType="submit" loading={loader}>
              Submit
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
}
