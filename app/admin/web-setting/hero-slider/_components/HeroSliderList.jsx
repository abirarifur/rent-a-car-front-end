"use client";
import DataTable from "@/app/_components/DataTable";
import { useDeleteHeroSliderMutation } from "@/rtk/service/heroSliderService";
import ActionBTN from "@/utils/ActionBTN";
import { notification, Popconfirm } from "antd";
import React from "react";
import { MdEditDocument } from "react-icons/md";
import { MdDelete } from "react-icons/md";

export default function HeroSliderList({ openHeroSliderForm, dataSource }) {
  const [deleteCar] = useDeleteHeroSliderMutation();

  async function deleteHeroSliderPrice(id) {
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
      title: "Heading",
      dataIndex: "heading",
      key: "heading",
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Image",
      dataIndex: "image_url",
      key: "image_url",
      render: (img) => <img src={img} alt="thumb" width={80} />,
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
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
          <ActionBTN
            toolText={"Edit"}
            onClick={() => openHeroSliderForm(record)}
          >
            <MdEditDocument className="text-xl" />
          </ActionBTN>
          <Popconfirm
            title="Delete the Data"
            description="Are you sure to delete this data?"
            onConfirm={() => deleteHeroSliderPrice(record.id)}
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
      <DataTable
        columns={columns}
        data={dataSource}
        searchPlaceText={"search by Title"}
      />
    </div>
  );
}
