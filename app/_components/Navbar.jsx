"use client";
import React, { useState } from "react";
import Container from "./Container";
// //import Image from "next/image";
// import Logo from "@/public/images/logo-1.jpg";
import { Drawer, Dropdown, Space } from "antd";
import { FaAngleDown } from "react-icons/fa";
import Link from "next/link";
import { RiMenuLine } from "react-icons/ri";
import { IoMdClose } from "react-icons/io";
import WebMobileSidebar from "./WebMobileSidebar";
import TopBar from "./TopBar";
import { useGetCarTypeListQuery } from "@/rtk/service/carTypeService";

const items = [
  {
    label: <Link href={"/services/daily"}>Daily Price</Link>,
    key: "0",
  },
  {
    label: <Link href={"/services/monthly"}>Monthly Price</Link>,
    key: "1",
  },
  {
    label: <Link href={"/services/division"}>Division</Link>,
    key: "2",
  },
  {
    label: <Link href={"/services/airport"}>Airport Price</Link>,
    key: "3",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { data } = useGetCarTypeListQuery();
  const carType = data?.data;

  const showDrawer = () => {
    setOpen(true);
  };
  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <TopBar />
      <div className="shadow-md bg-white px-2 py-3 sticky top-0 z-50">
        <Container>
          <div className="flex justify-between items-center">
            <img
              src={"/images/logo-1.jpg"}
              alt="logo"
              width={100}
              height={100}
            />
            <button
              type="button"
              onClick={showDrawer}
              className="block md:hidden"
            >
              <RiMenuLine className={`text-2xl`} />
            </button>
            <ul className="md:flex gap-6 items-center uppercase font-semibold hidden">
              <Link href="/">
                <li className="hover:text-primary transition duration-300">
                  Home
                </li>
              </Link>
              <Link href="/about">
                <li className="hover:text-primary transition duration-300">
                  About
                </li>
              </Link>
              <li className="hover:text-primary transition duration-300 cursor-pointer">
                <Dropdown
                  menu={{
                    items,
                  }}
                  trigger={["click"]}
                >
                  <Space>
                    Our Service
                    <FaAngleDown />
                  </Space>
                </Dropdown>
              </li>
              <Link href="/payment">
                <li className="hover:text-primary transition duration-300">
                  Payment
                </li>
              </Link>
              <Link href="/online-booking">
                <li className="hover:text-primary transition duration-300">
                  Online Booking
                </li>
              </Link>
              <Link href="/packages">
                <li className="hover:text-primary transition duration-300">
                  Packages
                </li>
              </Link>
              <li className="hover:text-primary transition duration-300 cursor-pointer">
                <Dropdown
                  dropdownRender={() => (
                    <div
                      className={
                        "flex flex-col gap-2 bg-white shadow-md rounded p-1"
                      }
                    >
                      {carType?.map((item, index) => {
                        return (
                          <div className="hover:bg-slate-100 px-2" key={index}>
                            <Link href={`/vehicles?id=${item.id}`}>
                              <p className="text-black text-base">
                                {item.title}
                              </p>
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  trigger={["click"]}
                >
                  <Link href="/vehicles">
                    <Space>
                      Vehicles
                      <FaAngleDown />
                    </Space>
                  </Link>
                </Dropdown>
              </li>
              <Link href="/contact-us">
                <li className="hover:text-primary transition duration-300">
                  Contact Us
                </li>
              </Link>
            </ul>
          </div>
        </Container>
      </div>
      <Drawer
        title={
          <div className="flex justify-between">
            <div>
              <Link href={"/"}>
                <img
                  src={"/images/logo-1.jpg"}
                  alt="logo"
                  width={120}
                  height={40}
                />
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <button type="button" onClick={onClose}>
                <IoMdClose className="text-2xl" />
              </button>
            </div>
          </div>
        }
        open={open}
        closeIcon={null}
        onClose={onClose}
        width={342}
      >
        <WebMobileSidebar onClose={onClose} />
      </Drawer>
    </>
  );
}
