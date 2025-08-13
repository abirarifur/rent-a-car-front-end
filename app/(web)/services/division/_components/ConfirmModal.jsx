import { useCreateDivisionBookingMutation } from "@/rtk/service/divisionBookingService";
import { Button, Modal, notification } from "antd";
import React from "react";

export default function ConfirmModal({
  data,
  handleClose,
  isConfirmModal,
  handleOnSubmit,
}) {
  const [createBooking, { isLoading }] = useCreateDivisionBookingMutation();

  function booking() {
    createBooking(data)
      .then((res) => {
        if (res.data.status === "success") {
          handleOnSubmit();
          return notification.success({
            message: "Your booking request has been sent successfully!",
            duration: 5,
          });
        } else {
          handleOnSubmit();
          throw new Error(res.message);
        }
      })
      .catch((err) => {
        handleOnSubmit();
        return notification.error({ message: err.message });
      });
  }
  return (
    <Modal
      title="Payment Details"
      centered
      open={isConfirmModal}
      onCancel={handleClose}
      footer={
        <div>
          <Button onClick={booking} type="primary" loading={isLoading}>
            Confirm
          </Button>
          <Button onClick={handleClose} type="default" className="ml-2">
            Cancel
          </Button>
        </div>
      }
    >
      <div className="space-y-5">
        <h3 className="text-3xl">Confirm Booking</h3>
        <ul className="divide-y-2">
          <strong>Booking:</strong>
          <li className="flex justify-between align-items py-2">
            <p>Date</p>
            <p>{new Date(data?.date_time).toLocaleTimeString()}</p>
          </li>
          <li className="flex justify-between align-items py-2">
            <p>Phone</p>
            <p>{data?.phone}</p>
          </li>
          <li className="flex justify-between align-items py-2">
            <p>Pick Method</p>
            <p>{data?.pick_and_drop}</p>
          </li>
          <li className="flex justify-between align-items py-2">
            <p className="font-bold text-xl">Price </p>
            <p className="font-bold text-xl">{data?.price}</p>
          </li>
        </ul>
        <ul className="divide-y-2">
          <strong>Car Details:</strong>
          <li className="flex justify-between align-items py-2">
            <p>Car</p>
            <p>{data?.car_name}</p>
          </li>
          <li className="flex justify-between align-items py-2">
            <p>Model</p>
            <p>{data?.model}</p>
          </li>
        </ul>
        <ul className="divide-y-2">
          <strong>Payment Details:</strong>
          <li className="flex justify-between align-items py-2">
            <p>Payment Method</p>
            <p>{data?.transaction_method}</p>
          </li>

          <li className="flex justify-between align-items py-2">
            <p>Transaction Phone Number</p>
            <p>{data?.transaction_number}</p>
          </li>
          <li className="flex justify-between align-items py-2">
            <p>Transaction Id</p>
            <p>{data?.transaction_id}</p>
          </li>
        </ul>

        <div className="mt-4">
          <p className="font-semibold">
            Note: Your booking request will be sent to the car owner and we will
            contact you shortly.
          </p>
        </div>
      </div>
    </Modal>
  );
}
