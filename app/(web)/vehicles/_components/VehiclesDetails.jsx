import React from "react";
import ChildWrap from "@/app/_components/ChildWrap";
import VehiclesLi from "./VehiclesLi";
//import { Image } from "antd";

export default function VehiclesDetails({ data }) {
  const description = JSON.parse(data.description);
  return (
    <ChildWrap>
      <div className="max-w-[1400px] m-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 flex-1">
          <img
            src={data.img_url}
            alt="image"
            className="rounded-xl"
            preview={false}
            visible={false}
          />
          <div className="space-y-3 flex-1">
            <h2 className="text-xl">Description</h2>
            <hr />
            <ul className="divide-y-2">
              {description.map((item) => {
                return (
                  <VehiclesLi
                    key={item.title}
                    label={item.title}
                    value={item.value}
                  />
                ); // assuming data is an array of objects with label and value properties
              })}
            </ul>
          </div>
        </div>
      </div>
    </ChildWrap>
  );
}
