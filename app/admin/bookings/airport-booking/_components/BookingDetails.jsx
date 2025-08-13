import { Button, Modal } from "antd";
import React from "react";

export default function BookingDetails({ isOpen, onClose, messageData }) {
  return (
    <Modal
      title="Booking Details"
      centered
      open={isOpen}
      onCancel={onClose}
      width={400}
      footer={false}
    >
      <div className="space-y-10">
        <div className="flex flex-col flex-wrap gap-10">
          <ul className="space-y-3 divide-y-2">
            <li className="py-2 flex justify-between ">
              <p>Name:</p> {messageData.name}
            </li>
            <li className="py-2 flex justify-between ">
              <p>Phone:</p> {messageData.phone}
            </li>
            <li className="py-2 flex justify-between ">
              <p>email:</p> {messageData.email ?? "N/A"}
            </li>
            <li className="py-2 flex justify-between ">
              <p>Car Type:</p> {messageData.airport.car_type}
            </li>
            <li className="py-2 flex justify-between ">
              <p>Car Name:</p> {messageData.airport.car_name}
            </li>
            <li className="py-2 flex justify-between ">
              <p>Car Model:</p> {messageData.airport.model}
            </li>
            <li className="py-2 flex justify-between ">
              <p>From:</p> {messageData.airport.from}
            </li>
            <li className="py-2 flex justify-between ">
              <p>Destination:</p> {messageData.airport.destination}
            </li>
            <li className="py-2 flex justify-between ">
              <p>Transaction Method:</p>
              <p className="uppercase"> {messageData.transaction_method}</p>
            </li>
            <li className="py-2 flex justify-between ">
              <p>Transaction Number:</p> {messageData.transaction_number}
            </li>
            <li className="py-2 flex justify-between ">
              <p>Transaction Id:</p> {messageData.transaction_id}
            </li>

            <li className="py-2 flex justify-between ">
              <p> Booking Date:</p>{" "}
              {new Date(messageData.date_time).toDateString()}
            </li>
          </ul>

          {/* <div className="flex-1">
            <div>
              Message: <br />
              {messageData.message}
            </div>
          </div> */}
        </div>

        <Button type="primary" onClick={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  );
}
