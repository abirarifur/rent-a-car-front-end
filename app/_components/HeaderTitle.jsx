import React from "react";

export default function HeaderTitle({ text, className }) {
  return (
    <h2
      className={`text-3xl md:text-4xl font-bold mb-10 underline underline-offset-8 ${
        className ? className : ""
      }`}
    >
      {text}
    </h2>
  );
}
