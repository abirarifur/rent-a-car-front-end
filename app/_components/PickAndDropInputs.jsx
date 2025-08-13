import { Form, Radio } from "antd";
import React from "react";

const options = [
  {
    label: "Only Drop",
    value: "Only Drop",
  },
  {
    label: "Pick And Drop",
    value: "Pick And Drop",
  },
];

export default function PickAndDorpInputs() {
  return (
    <div className="w-fit">
      <Form.Item
        label="Choose your Pick and Dorp"
        name="pick_and_drop"
        rules={[
          {
            required: true,
            message: "Please input your Pick and Dorp!",
          },
        ]}
      >
        <Radio.Group options={options} />
      </Form.Item>
    </div>
  );
}
