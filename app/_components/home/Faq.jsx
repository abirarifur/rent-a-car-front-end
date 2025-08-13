import React from "react";
import Wrapper from "../Wrapper";
import Container from "../Container";
import { Collapse } from "antd";
import HeaderTitle from "../HeaderTitle";

const items = [
  {
    key: "1",
    label: (
      <h4 className="text-xl font-semibold">
        How are rental rates calculated?
      </h4>
    ),
    children: (
      <p className="font-medium">
        The type of car, length of rental, and extra services all affect rental
        rates. We give you clear pricing information so you can understand
        exactly what youre getting. Be mindful of any extra costs.
      </p>
    ),
  },
  {
    key: "2",
    label: (
      <h4 className="text-xl font-semibold">
        What is the minimum car rental booking time?
      </h4>
    ),
    children: (
      <p className="font-medium">
        Atleast 30 minutes before starting the journey
      </p>
    ),
  },
  {
    key: "3",
    label: (
      <h4 className="text-xl font-semibold">
        Is it possible to choose specific car model?
      </h4>
    ),
    children: <p className="font-medium">Yes. (Based on Availability)</p>,
  },
  {
    key: "4",
    label: (
      <h4 className="text-xl font-semibold">What are the payment options?</h4>
    ),
    children: (
      <p className="font-medium">Bkash/Nagad/Credit Card/Bank Deposit</p>
    ),
  },
  {
    key: "5",
    label: (
      <h4 className="text-xl font-semibold">
        Can I rent a car for a month or no longer.
      </h4>
    ),
    children: (
      <p className="font-medium">
        We provide car rental service in hourly, daily, monthly, yearly
      </p>
    ),
  },
];

export default function Faq() {
  return (
    <Wrapper>
      <Container>
        <div className="space-y-6">
          <HeaderTitle text={`FAQs`} />
          <Collapse
            items={items}
            defaultActiveKey={["1"]}
            expandIconPosition="end"
            size="large"
          />
        </div>
      </Container>
    </Wrapper>
  );
}
