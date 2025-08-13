import React from "react";

export default function Wrapper({ children, className }) {
  return (
    <div className={`py-10 md:py-16 ${className ? className : ""}`}>
      {children}
    </div>
  );
}
