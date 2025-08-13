"use client";
import DataTable from "@/app/_components/DataTable";
import {
  useDeleteDailyPriceMutation,
  useGetDailyPriceListQuery,
} from "@/rtk/service/dailyService";
import ActionBTN from "@/utils/ActionBTN";
import { notification, Popconfirm } from "antd";
import React from "react";
import { MdEditDocument } from "react-icons/md";
import { MdDelete } from "react-icons/md";

export default function DailyPriceList({ openDailyForm }) {
  const { data } = useGetDailyPriceListQuery();
  const dataSource = data?.data || [];

  const [deleteDaily] = useDeleteDailyPriceMutation();

  async function deleteDailyPrice(id) {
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
      key: "modal",
    },
    {
      title: "In Dhaka City",
      dataIndex: "in_dhaka",
      key: "in_dhaka",
    },
    {
      title: "Out Off Dhaka",
      dataIndex: "out_dhaka",
      key: "out_dhaka",
    },
    {
      title: "C N G Per Km.",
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
          <ActionBTN toolText={"Edit"} onClick={() => openDailyForm(record)}>
            <MdEditDocument className="text-xl" />
          </ActionBTN>
          <Popconfirm
            title="Delete the task"
            description="Are you sure to delete this task?"
            onConfirm={() => deleteDailyPrice(record.id)}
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
