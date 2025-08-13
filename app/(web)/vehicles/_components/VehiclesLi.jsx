import React from "react";

export default function VehiclesLi({ label, value }) {
  return (
    <li className="flex flex-wrap justify-between py-2">
      <div className="text-sm font-semibold">{label}</div>
      <div className="text-sm">{value}</div>
    </li>
  );
}
