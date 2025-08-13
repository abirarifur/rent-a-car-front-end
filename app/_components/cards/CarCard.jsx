//import { Image } from "antd";
import React from "react";

export default function CarCard({ data }) {
  return (
    <div className="w-full border rounded-xl bg-white p-3 hover:shadow-info transition duration-300">
      <img
        src={data?.img_url}
        alt="package"
        className="rounded-lg"
        preview={false}
        visible={false}
        width={"100%"}
      />
      <p className="text-sm md:text-lg font-semibold text-center">
        {data?.title}
      </p>
    </div>
  );
}
