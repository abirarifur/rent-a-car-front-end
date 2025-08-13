"use client";
import {
  useCreateMonthlyPriceMutation,
  useUpdateMonthlyPriceMutation,
} from "@/rtk/service/monthlyService";
import { Button, Form, Input, Modal, notification, Select, Space } from "antd";
import { DatePicker } from "antd";
import { useState, useEffect } from "react";
import dayjs from "dayjs";
import { IoIosArrowDown } from "react-icons/io";
import { useLazyGetCarListWithCarTypeIdQuery } from "@/rtk/service/carService";
import { useSelector } from "react-redux";

const { RangePicker } = DatePicker;

export default function MonthlyForm({ isOpen, onClose, isUpdate, updateData }) {
  const [form] = Form.useForm();
  const [carList, setCarList] = useState([]);
  const [addPrice] = useCreateMonthlyPriceMutation();
  const [updatePrice] = useUpdateMonthlyPriceMutation();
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
    updateData && setUpdateId(updateData.id);

    isUpdate === true
      ? form.setFieldsValue({
          car_type: updateData.car_type,
          car_name: updateData.car_name,
          model: defaultDates,
          rent: updateData?.rent,
          cng_per_km: updateData?.cng_per_km,
          d_allowance_hour: updateData?.d_allowance_hour,
          d_allowance_Holiday: updateData?.d_allowance_Holiday,
          octane_per_km: updateData?.octane_per_km,
        })
      : form.resetFields();
  }, [updateData, form, isUpdate]);

  async function getCar(car) {
    const res = await getCarByType(car);
    setCarList(res.data.data);
  }

  function handleClose() {
    form.resetFields();
    onClose();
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
        rent: parseInt(values.rent),
        d_allowance_hour: parseInt(values.d_allowance_hour),
        d_allowance_Holiday: parseInt(values.d_allowance_Holiday),
        cng_per_km: parseInt(values.cng_per_km),
        octane_per_km: parseInt(values.octane_per_km),
      };

      if (isUpdate === true) {
        await updatePrice({ updateId, formData });
      } else {
        await addPrice(formData);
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
      title="Add Monthly Price"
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
                carList.map((car) => ({
                  value: car.title,
                  label: car.title,
                }))
              }
            />
          </Form.Item>
          <Form.Item
            name="model"
            label="Model"
            rules={[{ required: true, message: "Please input your Modal!" }]}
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
            name="rent"
            label="Rent"
            rules={[
              {
                required: true,
                message: "Please input your Rent Price!",
              },
            ]}
          >
            <Input placeholder="Rent" type="number" />
          </Form.Item>
          <Form.Item
            name="d_allowance_hour"
            label="Driver Allowance (per hour)"
            rules={[
              {
                required: true,
                message: "Please input your amount!",
              },
            ]}
          >
            <Input placeholder="Rent" type="number" />
          </Form.Item>
          <Form.Item
            name="d_allowance_Holiday"
            label="Driver Allowance (holiday)"
            rules={[
              {
                required: true,
                message: "Please input your amount!",
              },
            ]}
          >
            <Input placeholder="Rent" type="number" />
          </Form.Item>

          <Form.Item
            name="cng_per_km"
            label="CNG Per Km."
            rules={[
              {
                required: true,
                message: "Please input your C.N.G Per Km.!",
              },
            ]}
          >
            <Input placeholder="Per kilo" type="number" />
          </Form.Item>
          <Form.Item
            name="octane_per_km"
            label="Octane/Petrol Per Km."
            rules={[
              {
                required: true,
                message: "Please input your Octane/Petrol Per Km.!",
              },
            ]}
          >
            <Input placeholder="Octane/Petrol Per Km." type="number" />
          </Form.Item>
        </div>

        <Form.Item className="m-0 pt-6">
          <Space>
            <Button onClick={handleClose}>Close</Button>
            <Button type="primary" htmlType="submit" loading={loader}>
              Submit
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
}
