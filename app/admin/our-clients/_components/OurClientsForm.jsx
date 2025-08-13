/* eslint-disable no-unsafe-optional-chaining */
"use client";
import ImageUploader from "@/app/_components/ImageUploader";

import {
  useCreateOurClientMutation,
  useUpdateOurClientMutation,
} from "@/rtk/service/ourClientService";

import { Button, Form, Input, Modal, notification, Space } from "antd";
import { useEffect, useState } from "react";

export default function CarForm({ isOpen, onClose, isUpdate, updateData }) {
  const [form] = Form.useForm();
  const [addClient] = useCreateOurClientMutation();
  const [updateClient] = useUpdateOurClientMutation();
  const [updateId, setUpdateId] = useState();
  const [selectedImage, setSelectedImage] = useState();
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    setUpdateId(updateData.id);
    isUpdate === true
      ? form.setFieldsValue({
          name: updateData?.name,
          img_url: updateData?.img_url,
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

      if (!isUpdate && !selectedImage) {
        setLoader(false);
        return notification.warning({
          message: "Invalid Image",
          description: "Please provide a Image",
        });
      }
      if (selectedImage) {
        form.append("image_file", selectedImage.originFileObj);
      }
      if (isUpdate === true) {
        form.append("_method", "PUT");
      }
      form.append("name", values.name);

      if (isUpdate === true) {
        await updateClient({ updateId, form });
        setSelectedImage();
      } else {
        await addClient(form);
        setSelectedImage();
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
    setSelectedImage();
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
        <div className={"grid grid-cols-1 sm:grid-col-2 gap-x-5"}>
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: "Please Enter a Name!" }]}
          >
            <Input placeholder="name" />
          </Form.Item>
          <Form.Item name="img_url" label="Thumbnail">
            <ImageUploader
              imageFileHandler={(file) => setSelectedImage(file)}
              urlImage={updateData?.image_url}
            />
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
