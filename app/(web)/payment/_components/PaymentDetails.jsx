import Container from "@/app/_components/Container";
import HeaderTitle from "@/app/_components/HeaderTitle";
import Wrapper from "@/app/_components/Wrapper";
import React from "react";

export default function PaymentDetails() {
  return (
    <Wrapper>
      <Container>
        <div className="space-y-10">
          <div className="space-y-5">
            <HeaderTitle text={`Teams of payments`} />
            <ul className="space-y-3 list-inside list-decimal">
              <li>
                Written request for Vehicle should accompany 50% of the total
                cost, rest 50% to be paid before the tour finished.
              </li>
              <li>Please make payment before confirm your booking</li>
            </ul>
            <p className="mt-5">
              *** You can pay Car booking and rent a car bill through NCC Bank
              PLC Limited and bkash, direct office and Representative of Sarker
              rent a car.
            </p>
          </div>
          <div className="space-y-5">
            <h2 className="text-3xl font-semibold"> Payment Options</h2>
            <ul className="space-y-4 ">
              <li>
                <div>
                  <p>Bank Name:- NCC Bank PLC</p>
                  <p>Account Name:- SARKER RENT A-CAR</p>
                  <p>Enterprise Account Number:- 0033-0210024222</p>
                  <p>Branch Name:- UTTARA</p>
                  <p>Routing Number: 160264636</p>
                </div>
              </li>
              <li>
                Bkash Number:- 01681100022 (
                <span className="italic">Personal</span>)
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </Wrapper>
  );
}
