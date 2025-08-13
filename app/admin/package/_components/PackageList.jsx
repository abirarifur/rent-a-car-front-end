"use client";
import DataTable from "@/app/_components/DataTable";
import { useDeletePackageMutation } from "@/rtk/service/packageService";
import ActionBTN from "@/utils/ActionBTN";
import { notification, Popconfirm } from "antd";
import React from "react";
import { MdEditDocument } from "react-icons/md";
import { MdDelete } from "react-icons/md";

export default function PackageList({ openPackageForm, dataSource }) {
  const [deletePackage] = useDeletePackageMutation();

  async function deletePackagePrice(id) {
    try {
      const data = await deletePackage(id);
      if (data.data.status === 200) {
        return notification.success({
          message: "Data deleted successfully.",
          description: "Daily Data Remove successfully.",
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
      title: "Title",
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
      key: "updated_at",
      render: (date) => <>{new Date(date).toLocaleString()}</>,
    },

    {
      title: "Action",
      key: "action",
      render: (record) => (
        <div className="flex gap-2">
          <ActionBTN toolText={"Edit"} onClick={() => openPackageForm(record)}>
            <MdEditDocument className="text-xl" />
          </ActionBTN>
          <Popconfirm
            title="Delete the Data"
            description="Are you sure to delete this data?"
            onConfirm={() => deletePackagePrice(record.id)}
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
