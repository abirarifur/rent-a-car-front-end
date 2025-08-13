import { Button, Modal } from "antd";
import React from "react";

export default function ContactMessage({ isOpen, onClose, messageData }) {
  return (
    <Modal
      title="Contact Message"
      centered
      open={isOpen}
      onCancel={onClose}
      width={1000}
      footer={false}
    >
      <div className="space-y-10">
        <div className="flex flex-col flex-wrap gap-10">
          <div className="flex-1 flex flex-col gap-3">
            <div>Name: {messageData.name}</div>
            <div>Email: {messageData.email}</div>
            <div>Phone: {messageData.phone}</div>
            <div>Date: {new Date(messageData.updatedAt).toDateString()}</div>
          </div>

          <div className="flex-1">
            <div>
              Message: <br />
              {messageData.message}
            </div>
          </div>
        </div>

        <Button type="primary" onClick={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  );
}
