"use client";
import DataTable from "@/app/_components/DataTable";
import { useDeleteMonthlyPriceMutation } from "@/rtk/service/monthlyService";
import ActionBTN from "@/utils/ActionBTN";
import { notification, Popconfirm } from "antd";
import React from "react";
import { MdDelete, MdEditDocument } from "react-icons/md";
import { useSelector } from "react-redux";

export default function MonthlyPriceList({ openMonthlyForm }) {
  const dataSource = useSelector((state) => state.monthlyPrice);
  const [deleteDaily] = useDeleteMonthlyPriceMutation();

  async function deleteMonthlyPrice(id) {
    try {
      const data = await deleteDaily(id);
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
      title: "Car Type",
      dataIndex: "car_type",
      key: "car_type",
    },
    {
      title: "Car Name",
      dataIndex: "car_name",
      key: "car_name",
    },
    {
      title: "Model",
      dataIndex: "model",
      key: "model",
    },
    {
      title: "Rent",
      dataIndex: "rent",
      key: "rent",
    },
    {
      title: "Driver Allowances(Per Hour)",
      dataIndex: "d_allowance_hour",
      key: "d_allowance_hour",
    },
    {
      title: "Driver Allowances(Holiday)",
      dataIndex: "d_allowance_Holiday",
      key: "d_allowance_Holiday",
    },
    {
      title: "C.N.G Per Km.",
      dataIndex: "cng_per_km",
      key: "cng_per_km",
    },
    {
      title: "Octane/Petrol Per Km.",
      dataIndex: "octane_per_km",
      key: "octane_per_km",
    },

    {
      title: "Action",
      key: "action",
      render: (record) => (
        <div className="flex gap-2">
          <ActionBTN toolText={"Edit"} onClick={() => openMonthlyForm(record)}>
            <MdEditDocument className="text-xl" />
          </ActionBTN>
          <Popconfirm
            title="Delete the task"
            description="Are you sure to delete this task?"
            onConfirm={() => deleteMonthlyPrice(record.id)}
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
