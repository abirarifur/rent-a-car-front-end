import React from "react";
import Container from "./Container";
import Link from "next/link";
//import Image from "next/image";
// import Logo from "@/public/images/logo-1.jpg";
import { FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <div className="bg-gray-900 p-10">
        <Container className={"relative"}>
          <div className="grid grid-col-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-white">
            <div className="space-y-4">
              <img
                src={"/images/logo-1.jpg"}
                alt="logo"
                width={100}
                height={100}
              />
              <p className="w-full md:w-8/12 text-sm ">
                You can rent Sedan Car, Toyota Hiace Microbus, Toyota X-Noah
                Microbus, 16 Seated Toyota High Roof Hiace/Grand Cabin Microbus,
                Tourist Bus/AC Minibus & SUV from Dhaka Uttara to anywhere in
                Bangladesh.
              </p>
              <ul className="flex items-center gap-4">
                <li>
                  <Link
                    href="https://web.facebook.com/sarkerrentacar"
                    target="_blank"
                  >
                    <FaFacebook className="text-4xl hover:text-primary transition duration-300" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="http://www.youtube.com/@sarkerrentacar"
                    target="_blank"
                  >
                    <FaYoutube className="text-4xl hover:text-primary transition duration-300" />
                  </Link>
                </li>
                {/* <li>
                  <Link href="#">
                    <FaTwitter className="text-2xl hover:text-primary transition duration-300" />
                  </Link>
                </li> */}
                <li>
                  <Link
                    href="https://www.linkedin.com/in/sarkerrentacarbd"
                    target="_blank"
                  >
                    <FaLinkedin className="text-4xl hover:text-primary transition duration-300" />
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-xl">Address</h4>
              <hr className="w-4/12" />
              <ul className="space-y-2">
                <li>
                  <p className="underline">Head Office:</p>
                  <p className="font-semibold text-sm">
                    SECTOR #04,ROAD#14/C,HOUSE #07,(LIFT-5A)
                  </p>
                  <p className="font-semibold text-sm">UTTARA, DHAKA-1230</p>
                </li>
                <li>
                  <p className="underline">Our Car Rental Booth:</p>
                  <p className="font-semibold text-sm">
                    SECTOR#03,ROAD#2,PLOT#58
                  </p>
                  <p className="font-semibold text-sm">UTTARA, DHAKA-1230</p>
                </li>
                <li className="font-semibold text-sm">
                  Phone: +88 01681100022
                </li>
                <li className="font-semibold text-sm">
                  Email: sarkerrentacar@gmail.com
                </li>

                <li className="font-semibold text-sm">Office Time: 9AM- 9PM</li>
              </ul>
            </div>
            <div className="space-y-4 xl:justify-self-center">
              <h4 className="font-bold text-xl">Quick Link</h4>
              <hr className="w-4/12" />
              <ul className="space-y-2">
                <li className="font-semibold text-sm flex">
                  <Link href="/">
                    <p className="hover:text-primary hover:underline transition duration-300">
                      Home
                    </p>
                  </Link>
                </li>
                <li className="font-semibold text-sm flex">
                  <Link href="/about">
                    <p className="hover:text-primary hover:underline transition duration-300">
                      About
                    </p>
                  </Link>
                </li>

                <li className="font-semibold text-sm flex">
                  <Link href="/services/airport">
                    <p className="hover:text-primary hover:underline transition duration-300">
                      Airport Booking
                    </p>
                  </Link>
                </li>
                <li className="font-semibold text-sm flex">
                  <Link href="/online-booking">
                    <p className="hover:text-primary hover:underline transition duration-300">
                      Online Booking
                    </p>
                  </Link>
                </li>
                <li className="font-semibold text-sm flex">
                  <Link href="/payment">
                    <p className="hover:text-primary hover:underline transition duration-300">
                      Payment
                    </p>
                  </Link>
                </li>
                <li className="font-semibold text-sm flex">
                  <Link href="contact-us">
                    <p className="hover:text-primary hover:underline transition duration-300">
                      Contact
                    </p>
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4 xl:justify-self-center">
              <h4 className="font-bold text-xl">Sister Concern</h4>
              <hr className="w-4/12" />
              <ul className="space-y-2">
                <li className="font-semibold text-sm flex">
                  <Link href="http://www.shakirtradeinternational.com">
                    <p className="hover:text-primary hover:underline transition duration-300">
                      Shakir Trade International
                    </p>
                  </Link>
                </li>
                <li className="font-semibold text-sm flex">
                  <Link href="https://protracksvts.com">
                    <p className="hover:text-primary hover:underline transition duration-300">
                      Sarker Vehicle Tracker Service
                    </p>
                  </Link>
                </li>
                <li className="font-semibold text-sm flex">
                  <Link href="#">
                    <p className="hover:text-primary hover:underline transition duration-300">
                      Safayat Enterprise
                    </p>
                  </Link>
                </li>
                <li className="font-semibold text-sm flex ">
                  <div className="space-y-2 flex items-center mt-10 sm:mt-20">
                    <p className="">Payment Method:</p>
                    <div className="flex gap-1">
                      <img
                        src="/icons/BKash.png"
                        alt="bkash"
                        className="w-12 h-12 object-cover"
                      />
                      <img
                        src="/icons/Nagad.png"
                        alt="bkash"
                        className="w-12 h-12 object-cover"
                      />
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          {/* <div className="absolute bottom-0 right-10 text-white">
            <div className="flex gap-1">
              <img
                src="/icons/BKash.png"
                alt="bkash"
                className="w-12 h-12 object-cover"
              />
              <img
                src="/icons/Nagad.png"
                alt="bkash"
                className="w-12 h-12 object-cover"
              />
            </div>
          </div> */}
        </Container>
      </div>
      <div className="p-2 bg-gray-800 text-white">
        <p className="text-sm text-center font-semibold">All Right Reserved</p>
      </div>
    </>
  );
}
