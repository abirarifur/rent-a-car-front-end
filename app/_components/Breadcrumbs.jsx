import React from "react";

export default function Breadcrumbs({ title }) {
  return (
    <div className="p-5 md:p-10 bg-primary/10">
      <h1 className="text-3xl md:text-5xl text-center  font-semibold">
        {title}
      </h1>
    </div>
  );
}
