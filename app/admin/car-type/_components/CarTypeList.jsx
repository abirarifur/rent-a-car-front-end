"use client";
import DataTable from "@/app/_components/DataTable";
import { useDeleteCarTypeMutation } from "@/rtk/service/carTypeService";
import ActionBTN from "@/utils/ActionBTN";
import { notification, Popconfirm } from "antd";
import React from "react";
import { MdEditDocument } from "react-icons/md";
import { MdDelete } from "react-icons/md";

export default function CarTypeList({ openCarForm, dataSource }) {
  const [deleteCar] = useDeleteCarTypeMutation();

  async function deleteCarType(id) {
    try {
      const data = await deleteCar(id);
      if (data.data.status === 200) {
        return notification.success({
          message: "Data deleted successfully.",
          description: "Car Type Data Remove successfully.",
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
      dataIndex: "title",
      key: "title",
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
            onConfirm={() => deleteCarType(record.id)}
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
