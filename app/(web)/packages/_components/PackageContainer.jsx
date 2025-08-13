"use client";
import React from "react";
import PackageList from "./PackageList";
import { Modal } from "antd";
import PackageDetails from "./PackageDetails";

export default function PackageContainer() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedPackage, setSelectedPackage] = React.useState(null);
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
      <PackageList showPackage={(item) => selectedPackageHandler(item)} />
      <Modal
        title="Package Details"
        centered
        open={isOpen}
        onCancel={handleClose}
        width={1000}
        footer={false}
      >
        <PackageDetails data={selectedPackage} />
      </Modal>
    </>
  );
}
