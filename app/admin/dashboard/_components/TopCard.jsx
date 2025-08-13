import React from "react";

export default function TopCard({ title, count }) {
  return (
    <div className="rounded-xl shadow-info bg-white p-4 flex flex-col w-full">
      <p className="text-xl font-semibold">{title}</p>
      <p className="text-4xl font-medium">{count ?? 0}</p>
    </div>
  );
}
