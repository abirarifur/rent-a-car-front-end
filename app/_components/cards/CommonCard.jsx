import { Button } from "antd";
import React from "react";

export default function CommonCard({ title, children, onClick, btnTitle }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden w-full h-full">
      <div className="py-4.5 pr-4 border-b border-black-200">
        <div className="flex justify-between items-center">
          <div className="space-x-4.5 flex items-center">
            <div className="w-1.5 h-8 bg-primary rounded-e"></div>
            <p className="linenone font-medium text-black-700">{title}</p>
          </div>
          {btnTitle && (
            <Button type="primary" onClick={onClick}>
              {btnTitle}
            </Button>
          )}
        </div>
      </div>
      <div className="p-4 md:p-6">{children}</div>
    </div>
  );
}
