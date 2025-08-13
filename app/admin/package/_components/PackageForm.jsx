/* eslint-disable no-unsafe-optional-chaining */
"use client";
import ImageUploader from "@/app/_components/ImageUploader";
//import ImageUploader from "@/app/_components/ImageUploader";

import {
  useCreatePackageMutation,
  useUpdatePackageMutation,
} from "@/rtk/service/packageService";
import { Button, Form, Input, Modal, notification, Space } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useEffect, useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa6";

export default function PackageForm({ isOpen, onClose, isUpdate, updateData }) {
  const [form] = Form.useForm();
  const [addPrice] = useCreatePackageMutation();
  const [updatePackage] = useUpdatePackageMutation();
  const [updateId, setUpdateId] = useState();
  const [selectedImage, setSelectedImage] = useState();
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    setUpdateId(updateData.id);
    isUpdate === true
      ? form.setFieldsValue({
          title: updateData?.title,
          short_description: updateData?.short_description,
          img_url: updateData?.img_url,
          description: JSON.parse(updateData?.description),
          price: updateData?.price,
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
      const form = new FormData();

      if (!selectedImage) {
        setLoader(false);
        return notification.warning({
          message: "Invalid Image",
          description: "Please provide a Image",
        });
      }
      form.append("image_file", selectedImage.originFileObj);
      if (isUpdate === true) {
        form.append("_method", "PATCH");
      }
      form.append("title", values.title);
      form.append("short_description", values.short_description);
      if (!values?.description) {
        setLoader(false);
        return notification.warning({
          message: "Invalid description",
          description: "Please provide a description",
        });
      }
      form.append("description", JSON.stringify(values?.description));
      form.append("price", values?.price);

      if (isUpdate === true) {
        await updatePackage({ updateId, form });
        setSelectedImage();
      } else {
        setSelectedImage();
        await addPrice(form);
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
      title="Add Package"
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
          <Form.Item
            name="price"
            label="Price"
            rules={[{ required: true, message: "Please Enter Price" }]}
          >
            <Input placeholder="Price" type="number" />
          </Form.Item>
          <Form.Item
            name="short_description"
            label="Short Description"
            rules={[
              { required: true, message: "Please Enter a Short Description!" },
            ]}
          >
            <TextArea rows={5} />
          </Form.Item>
          <Form.Item name="img_url" label="Thumbnail">
            <ImageUploader
              imageFileHandler={(file) => setSelectedImage(file)}
              urlImage={updateData?.img_url}
            />
          </Form.Item>
        </div>
        <Form.List name="description">
          {(fields, { add, remove }) => (
            <div className="flex flex-col w-full">
              {fields.map(({ key, name, ...restField }) => (
                <div
                  key={key}
                  className="flex flex-wrap md:flex-nowrap gap-x-3"
                >
                  <Form.Item
                    {...restField}
                    name={[name, "title"]}
                    label="Title"
                    rules={[
                      {
                        required: true,
                        message: "Please input your Title!",
                      },
                    ]}
                  >
                    <Input placeholder="Title" />
                  </Form.Item>
                  <Form.Item
                    name={[name, "value"]}
                    label="Text"
                    rules={[
                      { required: true, message: "Please input your text!" },
                    ]}
                  >
                    <Input placeholder="Details" />
                  </Form.Item>

                  <div className="flex items-center mt-1 flex-1">
                    <Button type="primary" onClick={() => remove(name)}>
                      <FaTrash className="text-xl" />
                    </Button>
                  </div>
                </div>
              ))}
              <Form.Item>
                <Button
                  type="dashed"
                  onClick={() => add()}
                  block
                  icon={<FaPlus />}
                >
                  Add field
                </Button>
              </Form.Item>
            </div>
          )}
        </Form.List>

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
