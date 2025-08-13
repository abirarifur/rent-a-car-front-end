/* eslint-disable no-unsafe-optional-chaining */
"use client";
import {
  useCreateAirportPriceMutation,
  useUpdateAirportPriceMutation,
} from "@/rtk/service/airportService";
import { useLazyGetCarListWithCarTypeIdQuery } from "@/rtk/service/carService";

import { Button, Form, Input, Modal, notification, Select, Space } from "antd";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { useSelector } from "react-redux";

const { RangePicker } = DatePicker;

export default function AirportForm({ isOpen, onClose, isUpdate, updateData }) {
  const [carList, setCarList] = useState([]);
  const [form] = Form.useForm();
  const [addPrice] = useCreateAirportPriceMutation();
  const [updatePrice] = useUpdateAirportPriceMutation();
  // const dispatch = useDispatch();
  const [updateId, setUpdateId] = useState();
  const [loader, setLoader] = useState(false);
  const [getCarByType] = useLazyGetCarListWithCarTypeIdQuery();
  const carType = useSelector((state) => state.carType);

  useEffect(() => {
    const year = updateData?.model || "";
    const [startYear, endYear] = year.split("-");
    const defaultDates = [
      dayjs(`${startYear}-01-01`),
      dayjs(`${endYear}-12-31`),
    ];
    setUpdateId(updateData.id);

    isUpdate === true
      ? form.setFieldsValue({
          car_type: updateData?.car_type,
          car_name: updateData?.car_name,
          model: defaultDates,
          price: updateData?.price,
          from: updateData?.from,
          destination: updateData?.destination,
        })
      : form.resetFields();
  }, [updateData, form, isUpdate]);

  function handleClose() {
    form.resetFields();
    onClose();
  }

  async function getCar(car) {
    const res = await getCarByType(car);
    setCarList(res.data.data);
  }

  async function onFinish(values) {
    const modelYear = values.model.map((item) => new Date(item).getFullYear());
    setLoader(true);
    const carTypeOne = carType.find((item) => item.id === values.car_type);
    try {
      const formData = {
        car_type: carTypeOne ? carTypeOne.title : values.car_type,
        car_name: values.car_name,
        model: modelYear.join("-"),
        price: values.price,
        from: values.from,
        destination: values.destination,
      };

      if (isUpdate === true) {
        await updatePrice({ updateId, formData });
      } else {
        await addPrice(formData);
        // dispatch(setSingleDailyPrice(data.data));
      }

      setLoader(false);
      onClose();
      return notification.success({
        message: "Success",
        description: "Data updated successfully.",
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

  return (
    <Modal
      title="Add Daily Price"
      centered
      open={isOpen}
      onCancel={onClose}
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
        <div className={"grid grid-col-1 md:grid-cols-2 gap-x-5"}>
          <Form.Item
            name="car_type"
            label="Car Type"
            rules={[{ required: true, message: "Please Enter a Car Type!" }]}
          >
            <Select
              showSearch
              placeholder="Select a Car Type"
              optionFilterProp="children"
              // filterOption={filterOption}
              onSelect={getCar}
              suffixIcon={<IoIosArrowDown className="text-xl" />}
              options={
                carType.length > 0 &&
                carType?.map((car) => ({
                  value: car.id,
                  label: car.title,
                }))
              }
            />
          </Form.Item>
          <Form.Item
            name="car_name"
            label="Car Name"
            rules={[{ required: true, message: "Please Enter a Car Type!" }]}
          >
            <Select
              showSearch
              placeholder="Select a Division"
              optionFilterProp="children"
              // filterOption={filterOption}
              suffixIcon={<IoIosArrowDown className="text-xl" />}
              options={
                carList.length > 0 &&
                carList?.map((car) => ({
                  value: car.title,
                  label: car.title,
                }))
              }
            />
          </Form.Item>
          <Form.Item
            name="model"
            label="Model"
            rules={[{ required: true, message: "Please input your Model!" }]}
            // initialValue={updateData?.model}
          >
            <RangePicker
              picker="year"
              id={{
                start: "startInput",
                end: "endInput",
              }}
              onFocus={(_, info) => {
                console.log("Focus:", info.range);
              }}
              onBlur={(_, info) => {
                console.log("Blur:", info.range);
              }}
              size="large"
            />
          </Form.Item>
          <Form.Item
            name="price"
            label="Price"
            rules={[
              {
                required: true,
                message: "Please input your Price!",
              },
            ]}
          >
            <Input placeholder="Price" type="number" />
          </Form.Item>
          <Form.Item
            name="from"
            label="From"
            rules={[
              {
                required: true,
                message: "Please input your From!",
              },
            ]}
          >
            <Input placeholder="From" />
          </Form.Item>
          <Form.Item
            name="destination"
            label="Destination"
            rules={[
              {
                required: true,
                message: "Please input your Destination!",
              },
            ]}
          >
            <Input placeholder="Destination" />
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
