"use client";
import DataTable from "@/app/_components/DataTable";
import { useDeleteAirportBookingMutation } from "@/rtk/service/airportBookingService";
import ActionBTN from "@/utils/ActionBTN";
import { notification, Popconfirm } from "antd";
import React from "react";
import { FaEye } from "react-icons/fa6";
import { MdDelete } from "react-icons/md";

export default function BookingList({ openMessage, dataSource, loading }) {
  const [deleteBooking] = useDeleteAirportBookingMutation();

  async function deleteBookingHandler(id) {
    try {
      const data = await deleteBooking(id);
      if (data.data.status === 200) {
        return notification.success({
          message: "Data deleted successfully.",
          description: "Booking Data Remove successfully.",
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
      dataIndex: "airport",
      key: "airport.car_type",
      render: (recode) => recode?.car_type,
    },
    {
      title: "Car Name",
      dataIndex: "airport",
      key: "airport.car_name",
      render: (recode) => recode?.car_name,
    },
    {
      title: "Car Model",
      dataIndex: "airport",
      key: "airport.model",
      render: (recode) => recode?.model,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Date of Booking",
      key: "date_time",
      render: (recode) =>
        new Date(recode?.date_time).toDateString() +
        " " +
        new Date(recode?.date_time).toLocaleTimeString(),
    },

    {
      title: "From",
      dataIndex: "airport",
      key: "airport.from",
      render: (recode) => recode?.from,
    },
    {
      title: "Destination",
      dataIndex: "airport",
      key: "airport.destination",
      render: (recode) => recode?.destination,
    },

    {
      title: "Action",
      key: "action",
      render: (record) => (
        <div className="flex gap-2">
          <ActionBTN toolText={"View"} onClick={() => openMessage(record)}>
            <FaEye className="text-xl" />
          </ActionBTN>
          <Popconfirm
            title="Delete the task"
            description="Are you sure to delete this task?"
            onConfirm={() => deleteBookingHandler(record?.id)}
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
      <DataTable columns={columns} data={dataSource} loading={loading} />
    </div>
  );
}
