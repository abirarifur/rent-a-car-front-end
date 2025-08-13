"use client";
//import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Avatar, Drawer, Dropdown, notification } from "antd";
import Link from "next/link";
import { RiMenuLine } from "react-icons/ri";
// import Logo from "@/public/images/logo-1.jpg";
import { IoMdClose } from "react-icons/io";
import MobileSidebar from "./MobileSidebar";
import { FaRegUser } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { useGetWebCarListQuery } from "@/rtk/service/carService";
import { setCars } from "@/rtk/features/carSlice";
import { useLogoutUserMutation } from "@/rtk/service/authService";
import Cookies from "js-cookie";
import { useGetCarTypeListQuery } from "@/rtk/service/carTypeService";
import { setCarType } from "@/rtk/features/carTypeSlice";

export default function Navbar() {
  // const user = useSelector((state) => state.user);
  const [open, setOpen] = useState(false);

  const router = useRouter();
  const dispatch = useDispatch();
  const { data } = useGetWebCarListQuery();
  const { data: carType } = useGetCarTypeListQuery();
  const [logout] = useLogoutUserMutation();

  useEffect(() => {
    dispatch(setCars(data?.data));
    dispatch(setCarType(carType?.data));
  }, [data, carType]);
  // const dispatch = useDispatch();
  // function logout() {
  //   cookies.remove("Authorization");
  //   router.push("/admin-login");
  // }
  const showDrawer = () => {
    setOpen(true);
  };
  const onClose = () => {
    setOpen(false);
  };
  async function formSubmit() {
    try {
      const res = await logout();
      if (res?.data?.status === "success") {
        notification.success({
          message: "Logged out successfully",
        });
        Cookies.remove("Authorization");
        router.push("/admin-login");
      }
    } catch (error) {
      return notification.info({
        message: error.message,
      });
    }
  }
  return (
    <>
      <div className="py-4.5 px-4 md:px-8 shadow-sha_dash flex gap-3 justify-between items-center sticky top-0 z-50 bg-white">
        <div className="hidden md:block">Welcome Back</div>
        <button type="button" onClick={showDrawer} className="block md:hidden">
          <RiMenuLine className={`text-2xl`} />
        </button>
        <div className="flex gap-6 items-center">
          <Dropdown
            trigger={["click"]}
            dropdownRender={() => (
              <div className="p-2 bg-white shadow-lg rounded-[14px]">
                <ul className="flex flex-col gap-1">
                  <li
                    className="p-2 text-primary hover:bg-black-200 rounded transition font-bold cursor-pointer"
                    onClick={formSubmit}
                  >
                    Logout
                  </li>
                </ul>
              </div>
            )}
          >
            <Avatar size={36} icon={<FaRegUser />} />
            {/* <div className="flex gap-2.5 items-center cursor-pointer">
              <Avatar size={64} icon={<FaRegUser />} />
              <div className="flex flex-col gap-1.5">
                <p className="leading-none hidden md:block"></p>
                <div className="py-1 px-2 rounded-full bg-five text-center leading-none w-fit hidden md:block">
                  <p className="text-primary text-xs leading-none capitalize">
                    Admin
                  </p>
                </div>
              </div>
              <FaArrowCircleDown className="text-2xl" />
            </div> */}
          </Dropdown>
        </div>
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
        <MobileSidebar onClose={onClose} />
      </Drawer>
    </>
  );
}
