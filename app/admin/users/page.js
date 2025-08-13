"use client";
import DataTable from "@/app/_components/DataTable";
import { useGetUserListQuery } from "@/rtk/service/userService";
// import { Input } from "antd";
// import { useState } from "react";

export default function Page() {
  const { data, isLoading } = useGetUserListQuery();
  // const [searchText, setSearchText] = useState("");

  // const handleSearch = (e) => {
  //   setSearchText(e.target.value);
  // };

  // Filter data based on search text

  // const filteredData =
  //   data?.data &&
  //   data?.data.filter((item) =>
  //     item.phone.toLowerCase().includes(searchText.toLowerCase())
  //   );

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
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      filterSearch: true,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    // {
    //   title: "Price",
    //   dataIndex: "price",
    //   key: "price",
    // },
  ];
  return (
    <div className="w-full">
      {/* <Input
        placeholder="Search in Phone"
        onChange={handleSearch}
        style={{ marginBottom: 16, width: 300 }}
        allowClear
      /> */}
      <DataTable
        columns={columns}
        data={data?.data}
        loading={isLoading}
        searchPlaceText={"Search By Phone"}
      />
    </div>
  );
}
