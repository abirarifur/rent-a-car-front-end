import React from "react";

export default function Container({ children, className }) {
  return (
    <div
      className={`max-w-[1400px] m-auto w-full ${className ? className : ""}`}
    >
      {children}
    </div>
  );
}
