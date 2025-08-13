import React from "react";
import Container from "../../../_components/Container";

export default function MonthlyDetails() {
  return (
    <Container>
      <p>
        We’re very glad to present the quotation for above mentioned project.
        Details are below for your kind consideration.
      </p>
      <ul className="mt-4 space-y-4 list-decimal list-inside">
        <li>The first party will provide to good condition car with drivers</li>
        <li>
          Contract Period: Both party agreed to valid the contract for next one
          year. Rental Period 26 Days,
        </li>
        <li>
          Cancel the contract: This agreement should be kept in force for at
          least one month before the first party and the second party will be
          issued, after one month, both parties will be notified through notice
          one month ago.
        </li>
        <li>
          Billing procedure: First party will submit the bill by the first week
          of the next month and subsequently Second Party will pay the monthly
          bill vide Account payee cheque after providing service within 7
          working days of the next month upon submission the bill.
        </li>
        <li>
          Toll/Parking charge: Second Party will pay ferry, bridge toll, parking
          charge etc for its own use.
        </li>
        <li>
          Driver’s allowance: Second party will allow Taka 100/- for daily
          allowance for every working day as per company official calendar. He
          also allowed Tk 50 hourly rate of OT when perform more than 10 hours.
          Moreover, Driver will get Taka 500/- instead of Taka 100/- for any
          work on Friday and holiday.
        </li>
        <li>
          Friday/holiday work: Second Party will pay BDT 1,500.00 (one thousand
          five hundred) only for the work on each Friday / holiday to the fist
          party.
        </li>
        <li>
          AIT & VAT: According to the government rule AIT and VAT will be
          completed on bill and deluded and deposed by the Secord party to the
          treasury of the Bangladesh Bank. Deducted upon the submission amount
          of the bill by the Second Party and the amount will be deposited to
          the treasury of the Bangladesh Bank.
        </li>
        <li>
          Hartal/strike/Blockade: Office time schedule will be changed on the
          hartal / strike / blockade day by the Second Party. Vehicle will play
          according to that schedule.
        </li>
        <li>
          7 Days use: Second Party will use the vehicle for 6 days a week
          according to the office requirement.
        </li>
        <li>
          Alternate Driver: First Party will provide a substitute driver in case
          of absent of driver so that Second Party may not face any trouble.
        </li>
      </ul>
    </Container>
  );
}
