"use client";
import DataTable from "@/app/_components/DataTable";
import { useDeleteDivisionPriceMutation } from "@/rtk/service/divisionService";
import ActionBTN from "@/utils/ActionBTN";
import { notification, Popconfirm } from "antd";
import React from "react";
import { MdDelete, MdEditDocument } from "react-icons/md";
import { useSelector } from "react-redux";

export default function DivisionPriceList({ openMonthlyForm }) {
  const dataSource = useSelector((state) => state.divisionPrice);
  const [deleteDivision] = useDeleteDivisionPriceMutation();

  async function deleteDivisionPrice(id) {
    try {
      const data = await deleteDivision(id);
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
      title: "Divisions",
      dataIndex: "division",
      key: "division",
    },
    {
      title: "Districts",
      dataIndex: "district",
      key: "district",
    },
    {
      title: "District price",
      key: "district_price",
      render: (record) => {
        const data = JSON.parse(record.price_list);
        return (
          <div className="flex gap-2">
            {data.map((price, index) => (
              <div key={index}>
                {price.carName} | {price.price}
              </div>
            ))}
          </div>
        );
      },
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
            onConfirm={() => deleteDivisionPrice(record.id)}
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
