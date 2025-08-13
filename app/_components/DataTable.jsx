"use client";
import { Input, Table } from "antd";
import React, { useEffect, useState } from "react";

export default function DataTable({ data, columns, loading, searchPlaceText }) {
  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState(data);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);

    const filtered = data.filter((item) =>
      Object.values(item).some((field) =>
        String(field).toLowerCase().includes(value.toLowerCase())
      )
    );

    setFilteredData(filtered);
  };
  useEffect(() => {
    setFilteredData(data);
  }, [data]);
  return (
    <>
      <Input
        placeholder={searchPlaceText}
        value={searchText}
        onChange={handleSearch}
        style={{ marginBottom: 16, width: 300 }}
      />
      <Table
        dataSource={filteredData}
        columns={columns}
        scroll={{ x: 1000 }}
        loading={loading}
      />
    </>
  );
}
