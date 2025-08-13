import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div className="flex w-full h-full ">
      <Sidebar />
      <div className="w-full">
        <Navbar />
        <div className="w-full md:p-8 bg-[#F8F4F3] min-h-[91vh] h-full flex">
          {children}
        </div>
      </div>
    </div>
  );
}
