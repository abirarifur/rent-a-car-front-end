"use client";
import DataTable from "@/app/_components/DataTable";
import { useDeleteOurClientMutation } from "@/rtk/service/ourClientService";
import ActionBTN from "@/utils/ActionBTN";
import { notification, Popconfirm } from "antd";
import React from "react";
import { MdEditDocument } from "react-icons/md";
import { MdDelete } from "react-icons/md";

export default function CarList({ openCarForm, dataSource }) {
  const [deleteCar] = useDeleteOurClientMutation();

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
      title: "Client Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Thumbnail",
      dataIndex: "image_url",
      key: "image_url",
      render: (img) => <img src={img} alt="thumb" width={80} />,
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
