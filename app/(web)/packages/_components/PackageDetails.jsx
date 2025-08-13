import React from "react";
import PackLi from "./PackLi";
//import Image from "next/image";
import ChildWrap from "@/app/_components/ChildWrap";
import { Button } from "antd";
import BookingForm from "./BookingForm";

export default function PackageDetails({ data }) {
  const [bookingModal, setBookingModal] = React.useState(false);

  const description = JSON.parse(data.description);

  function handleClose() {
    setBookingModal(false);
    // setDailyId();
  }

  return (
    <>
      <ChildWrap>
        <div className="max-w-[1400px] m-auto w-full">
          <div className="flex flex-wrap md:flex-nowrap gap-10">
            <img src={data.img_url} alt="image" width={300} height={500} />
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap justify-between items-center">
                <h2 className="text-xl">Description</h2>
                <Button type="primary" onClick={() => setBookingModal(true)}>
                  Book Now
                </Button>
              </div>
              <hr />
              <ul className="divide-y-2">
                {description.map((item) => {
                  return (
                    <PackLi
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
      <BookingForm
        packageId={data.id}
        packageName={data.title}
        isOpen={bookingModal}
        handleClose={handleClose}
      />
    </>
  );
}
