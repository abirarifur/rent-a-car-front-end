/* eslint-disable no-unsafe-optional-chaining */
"use client";
import ImageUploader from "@/app/_components/ImageUploader";
import {
  useCreateHeroSliderMutation,
  useUpdateHeroSliderMutation,
} from "@/rtk/service/heroSliderService";

import { Button, Form, Input, Modal, notification, Space } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useEffect, useState } from "react";

export default function HeroSliderForm({
  isOpen,
  onClose,
  isUpdate,
  updateData,
}) {
  const [form] = Form.useForm();
  const [addHeroSlider] = useCreateHeroSliderMutation();
  const [updateHeroSlider] = useUpdateHeroSliderMutation();
  const [updateId, setUpdateId] = useState();
  const [selectedImage, setSelectedImage] = useState();
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    setUpdateId(updateData.id);

    isUpdate === true
      ? form.setFieldsValue({
          heading: updateData?.heading,
          title: updateData?.title,
          image_url: updateData?.image_url,
          description: updateData?.description,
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
      form.append("heading", values.heading);
      form.append("title", values.title);
      form.append("description", values.description);

      if (isUpdate === true) {
        await updateHeroSlider({ updateId, form });
        setSelectedImage();
      } else {
        await addHeroSlider(form);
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
      title="Add Slider"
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
            name="heading"
            label="Heading"
            rules={[{ required: true, message: "Please Enter a Heading!" }]}
          >
            <Input placeholder="Heading" />
          </Form.Item>

          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: "Please Enter a Title!" }]}
          >
            <Input placeholder="Title" />
          </Form.Item>
          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: "Please Enter a Description!" }]}
          >
            <TextArea rows={5} />
          </Form.Item>
          <Form.Item name="image_url" label="Thumbnail">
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
