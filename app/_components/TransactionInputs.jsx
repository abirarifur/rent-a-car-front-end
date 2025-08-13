import { Form, Input } from "antd";
import React from "react";

export default function TransactionInputs({ transactionMethod }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
      <Form.Item
        label={`Your ${transactionMethod.toUpperCase()} Number`}
        name="transaction_number"
        rules={[
          {
            required: true,
            message: "Please input your Number!",
          },
        ]}
      >
        <Input type="number" placeholder="Number" className="w-full h-12" />
      </Form.Item>
      <Form.Item
        label="Transaction Id"
        name="transaction_id"
        rules={[
          {
            required: true,
            message: "Please input your Transaction Id!",
          },
        ]}
      >
        <Input
          type="text"
          placeholder="Transaction Id"
          className="w-full h-12"
        />
      </Form.Item>
    </div>
  );
}
