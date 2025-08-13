"use client";
import DataTable from "@/app/_components/DataTable";
import { useDeleteCarMutation } from "@/rtk/service/carService";
import ActionBTN from "@/utils/ActionBTN";
import { notification, Popconfirm } from "antd";
import React from "react";
import { MdEditDocument } from "react-icons/md";
import { MdDelete } from "react-icons/md";

export default function CarList({ openCarForm, dataSource }) {
  const [deleteCar] = useDeleteCarMutation();

  async function deleteCarPrice(id) {
    try {
      const data = await deleteCar(id);
      if (data.data.status === 200) {
        return notification.success({
          message: "Data deleted successfully.",
          description: "Car Data Remove successfully.",
        });
      }
    } catch (error) {
      return notification.success({
        message: error.message,
      });
    }
  }

  const columns = [
    {
      title: "Sl",
      key: "id",
      render: (id, record, index) => {
        ++index;
        return index;
      },
    },
    {
      title: "Car Type",
      key: "car_type",
      render: (record) => <p>{record?.car_type?.title}</p>,
    },
    {
      title: "Car Name",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Thumbnail",
      dataIndex: "img_url",
      key: "img_url",
      render: (img) => <img src={img} alt="thumb" width={80} />,
    },
    {
      title: "Date Created",
      dataIndex: "updated_at",
      key: "updatedAt",
      render: (date) => <>{new Date(date).toLocaleString()}</>,
    },

    {
      title: "Action",
      key: "action",
      render: (record) => (
        <div className="flex gap-2">
          <ActionBTN toolText={"Edit"} onClick={() => openCarForm(record)}>
            <MdEditDocument className="text-xl" />
          </ActionBTN>
          <Popconfirm
            title="Delete the Data"
            description="Are you sure to delete this data?"
            onConfirm={() => deleteCarPrice(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <ActionBTN toolText={"Delete"}>
              <MdDelete className="text-xl" />
            </ActionBTN>
          </Popconfirm>
        </div>
      ),
    },
  ];
  return (
    <div>
      <DataTable columns={columns} data={dataSource} />
    </div>
  );
}
