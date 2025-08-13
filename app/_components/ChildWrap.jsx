import React from "react";

export default function ChildWrap({ children }) {
  return (
    <div className="px-4" id="webChildWrap">
      {children}
    </div>
  );
}
