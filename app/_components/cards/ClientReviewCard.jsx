//import Image from "next/image";
import React from "react";

export default function ClientReviewCard({ item }) {
  return (
    <div className="flex flex-col items-center md:flex-row md:items-start gap-3 md:gap-5 p-3 md:p-6 rounded shadow-xl border">
      <div className="w-16 md:w-[100px] h-16 md:h-[100px] rounded-full overflow-hidden relative ">
        <img src={item?.imageUrl} alt="client" fill objectFit="cover" />
      </div>

      <div className="space-y-3 flex-1">
        <h6 className="text-primary/70 font-semibold text-lg text-center md:text-left">
          {item?.name}
        </h6>
        <p className="text-sm text-center md:text-left">{item.review}</p>
      </div>
    </div>
  );
}
