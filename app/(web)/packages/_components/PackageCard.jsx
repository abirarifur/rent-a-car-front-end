//import Image from "next/image";
import React from "react";

export default function PackageCard({ data }) {
  return (
    <div className="w-full border rounded-xl bg-white p-3 hover:shadow-info cursor-pointer transition duration-300">
      <p className="text-sm md:text-lg font-medium">
        Price: <span className="text-primary">{data.price}</span> BDT
      </p>
      <img
        src={data.img_url}
        alt="package"
        width={350}
        height={250}
        className="rounded-lg"
      />
      <p className="text-sm md:text-lg font-semibold">{data.title}</p>
    </div>
  );
}
