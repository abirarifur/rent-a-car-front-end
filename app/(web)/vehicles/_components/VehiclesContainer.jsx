"use client";
import React from "react";
import { Modal } from "antd";
import VehiclesDetails from "./VehiclesDetails";
import VehiclesList from "./VehiclesList";
import { useSearchParams } from "next/navigation";

export default function VehiclesContainer() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedPackage, setSelectedPackage] = React.useState(null);
  const searchParams = useSearchParams();

  const carTypeId = searchParams.get("id");
  // Function to handle selected package and open modal with package details
  function selectedPackageHandler(selectedPackage) {
    setIsOpen(true);
    setSelectedPackage(selectedPackage);
  }
  const handleClose = () => {
    setIsOpen(false);
    setSelectedPackage(null);
  };
  return (
    <>
      <VehiclesList
        carTypeId={carTypeId}
        showPackage={(item) => selectedPackageHandler(item)}
      />
      <Modal
        title="Car Details"
        centered
        open={isOpen}
        onCancel={handleClose}
        width={1000}
        footer={false}
      >
        <VehiclesDetails data={selectedPackage} />
      </Modal>
    </>
  );
}
