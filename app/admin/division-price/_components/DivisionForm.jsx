"use client";
import { Button, Form, Input, Modal, notification, Select, Space } from "antd";
import { IoIosArrowDown } from "react-icons/io";

import { useState, useEffect } from "react";
import { DatePicker } from "antd";
import { FaPlus, FaTrash } from "react-icons/fa6";
import {
  useCreateDivisionPriceMutation,
  useUpdateDivisionPriceMutation,
} from "@/rtk/service/divisionService";
import { formatCarModelsToDate } from "../helpers/modifyTheUpdateData";
import { useLazyGetCarListWithCarTypeIdQuery } from "@/rtk/service/carService";
import {
  bangladeshDivisionsAndDistricts,
  divisionsData,
} from "@/app/_assets/data/divisionData";
import { useSelector } from "react-redux";
// import dayjs from "dayjs";
const { RangePicker } = DatePicker;

export default function DivisionForm({
  isOpen,
  onClose,
  isUpdate,
  updateData,
}) {
  const [selectedDivision, setSelectedDivision] = useState();
  function getDivision(val) {
    const data = bangladeshDivisionsAndDistricts;
    setSelectedDivision(data[val]);
  }

  const [form] = Form.useForm();
  const [carList, setCarList] = useState([]);
  const [addPrice] = useCreateDivisionPriceMutation();
  const [updatePrice] = useUpdateDivisionPriceMutation();
  const [updateId, setUpdateId] = useState();
  const [loader, setLoader] = useState(false);
  const [getCarByType] = useLazyGetCarListWithCarTypeIdQuery();
  const carType = useSelector((state) => state.carType);

  useEffect(() => {
    // const year = updateData?.model || "";
    // const [startYear, endYear] = year.split("-");
    // const defaultDates = [
    //   dayjs(`${startYear}-01-01`),
    //   dayjs(`${endYear}-12-31`),
    // ];

    if (isUpdate === true) {
      setUpdateId(updateData.id);
      const price_list_data = updateData
        ? JSON.parse(updateData.price_list)
        : [];

      const finalData = formatCarModelsToDate(price_list_data);

      form.setFieldsValue({
        division: updateData?.division,
        district: updateData?.district,
        details: finalData,
      });
    } else {
      form.resetFields();
    }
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
    // const modelYear = values.model.map((item) => new Date(item).getFullYear());
    setLoader(true);

    try {
      const formData = {
        division: values.division,
        district: values.district,
        price_list: JSON.stringify(values.details),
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
      title="Add Division Price"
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
            name="division"
            label="Division"
            rules={[{ required: true, message: "Please Enter a Division!" }]}
          >
            <Select
              showSearch
              placeholder="Select a Division"
              optionFilterProp="children"
              // filterOption={filterOption}
              onChange={(value) => getDivision(value)}
              suffixIcon={<IoIosArrowDown className="text-xl" />}
              options={divisionsData}
            />
          </Form.Item>
          <Form.Item
            name="district"
            label="District"
            rules={[{ required: true, message: "Please Enter a District!" }]}
          >
            <Select
              showSearch
              placeholder="Select a District"
              optionFilterProp="children"
              // filterOption={filterOption}
              // onChange={(value) => setListingType(value)}
              suffixIcon={<IoIosArrowDown className="text-xl" />}
              options={selectedDivision}
            />
          </Form.Item>
        </div>
        <Form.List name="details">
          {(fields, { add, remove }) => (
            <div className="flex flex-col w-full">
              {fields.map(({ key, name, ...restField }) => (
                <div
                  key={key}
                  className="flex flex-wrap md:flex-nowrap gap-x-3"
                >
                  <Form.Item
                    {...restField}
                    name={[name, "car_type"]}
                    label="Car Type"
                    rules={[
                      {
                        required: true,
                        message: "Please input your Car Type!",
                      },
                    ]}
                  >
                    <Select
                      showSearch
                      placeholder="Select a Division"
                      optionFilterProp="children"
                      // filterOption={filterOption}
                      onSelect={getCar}
                      suffixIcon={<IoIosArrowDown className="text-xl" />}
                      options={carType.map((car) => ({
                        value: car.id,
                        label: car.title,
                      }))}
                      style={{ width: "150px" }}
                    />
                  </Form.Item>
                  <Form.Item
                    {...restField}
                    name={[name, "carName"]}
                    label="Car Name"
                    rules={[
                      {
                        required: true,
                        message: "Please input your Car Name!",
                      },
                    ]}
                  >
                    <Select
                      showSearch
                      placeholder="Select a Division"
                      optionFilterProp="children"
                      // filterOption={filterOption}
                      suffixIcon={<IoIosArrowDown className="text-xl" />}
                      options={carList.map((car) => ({
                        value: car.title,
                        label: car.title,
                      }))}
                      style={{ width: "150px" }}
                    />
                  </Form.Item>
                  <Form.Item
                    name={[name, "model"]}
                    label="Model"
                    rules={[
                      { required: true, message: "Please input your Modal!" },
                    ]}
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
                    name={[name, "price"]}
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
