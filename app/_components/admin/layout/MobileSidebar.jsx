"use client";
import { useLogoutUserMutation } from "@/rtk/service/authService";
import { Button, Menu, notification } from "antd";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BiWorld } from "react-icons/bi";
import { FaCarSide } from "react-icons/fa";
import { FaLocationDot, FaPerson } from "react-icons/fa6";
import { GoPackage } from "react-icons/go";
import { MdSpaceDashboard } from "react-icons/md";
import { RiContactsBook2Fill } from "react-icons/ri";
import { SiDailydotdev } from "react-icons/si";
import { TbBrandBooking, TbCalendarMonth } from "react-icons/tb";
// import { useRouter } from "next/router";
// import { useSelector } from "react-redux";

export default function MobileSidebar({ onClose }) {
  const pathname = usePathname();
  const router = useRouter();

  const [logout] = useLogoutUserMutation();
  // const user = useSelector((state) => state.user);

  async function logoutHandler() {
    try {
      const res = await logout();
      if (res.data.status === "success") {
        notification.success({
          message: "Logged out successfully",
        });
        // dispatch(logout());
        router.push("/admin-login");
      }
    } catch (error) {
      return notification.info({
        message: error.message,
      });
    }
  }

  function getItem(label, key, icon, children) {
    return {
      key,
      icon,
      children,
      label,
    };
  }
  const items = [
    getItem(
      <Link href={"/admin/dashboard"}>Dashboard</Link>,
      "/admin/dashboard",
      <MdSpaceDashboard style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/admin/airport-price"}>Airport Price</Link>,
      "/admin/airport-price",
      <SiDailydotdev style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/admin/daily-price"}>Daily Price</Link>,
      "/admin/daily-price",
      <SiDailydotdev style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/admin/monthly-price"}>Monthly Price</Link>,
      "/admin/monthly-price",
      <TbCalendarMonth style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/admin/division-price"}>Division Price</Link>,
      "/admin/division-price",
      <FaLocationDot style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/admin/contact-us"}>Contact us</Link>,
      "/admin/contact-us",
      <RiContactsBook2Fill style={{ fontSize: "18px" }} />
    ),
    getItem(
      "Bookings",
      "bookings",
      <TbBrandBooking style={{ fontSize: "18px" }} />,
      [
        getItem(
          <Link href={"/admin/bookings/airport-booking"}>Airport Booking</Link>,
          "/admin/bookings/airport-booking",
          <TbBrandBooking style={{ fontSize: "18px" }} />
        ),
        getItem(
          <Link href={"/admin/bookings/online-booking"}>Online Booking</Link>,
          "/admin/bookings/online-booking",
          <TbBrandBooking style={{ fontSize: "18px" }} />
        ),
        getItem(
          <Link href={"/admin/bookings/daily-booking"}>Daily Booking</Link>,
          "/admin/bookings/daily-booking",
          <TbBrandBooking style={{ fontSize: "18px" }} />
        ),
        getItem(
          <Link href={"/admin/bookings/monthly-booking"}>Monthly Booking</Link>,
          "/admin/bookings/monthly-booking",
          <TbBrandBooking style={{ fontSize: "18px" }} />
        ),
        getItem(
          <Link href={"/admin/bookings/division-booking"}>
            Division Booking
          </Link>,
          "/admin/bookings/division-booking",
          <TbBrandBooking style={{ fontSize: "18px" }} />
        ),
        getItem(
          <Link href={"/admin/bookings/package-booking"}>Package Booking</Link>,
          "/admin/bookings/package-booking",
          <TbBrandBooking style={{ fontSize: "18px" }} />
        ),
      ]
    ),

    getItem(
      <Link href={"/admin/package"}>Package</Link>,
      "/admin/package",
      <GoPackage style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/admin/car-type"}>Car Type</Link>,
      "/admin/car-type",
      <FaCarSide style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/admin/cars"}>Cars</Link>,
      "/admin/cars",
      <FaCarSide style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/admin/users"}>Customers</Link>,
      "/admin/users",
      <FaPerson style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/admin/our-clients"}>Our Client</Link>,
      "/admin/our-clients",
      <FaPerson style={{ fontSize: "18px" }} />
    ),
    getItem(
      "Web Site Settings",
      "web-site-settings",
      <BiWorld style={{ fontSize: "18px" }} />,
      [
        getItem(
          <Link href={"/admin/web-setting/hero-slider"}>Hero Slider</Link>,
          "/admin/web-setting/hero-slider",
          <BiWorld style={{ fontSize: "18px" }} />
        ),
      ]
    ),
  ];
  return (
    <div className="">
      <Menu
        style={{
          border: "none",
          maxHeight: "90vh",
          overflow: "auto",
        }}
        onClick={onClose}
        defaultSelectedKeys={[pathname]}
        defaultOpenKeys={[
          `${
            pathname.includes("/roles")
              ? "role"
              : pathname.includes("/bookings")
              ? "bookings"
              : pathname.includes("/nft-management")
              ? "nft-manage"
              : pathname.includes("/mystery-box")
              ? "mysteryBox"
              : pathname.includes("/redeem")
              ? "redeemRequest"
              : pathname.includes("/settings")
              ? "setting"
              : pathname.includes("/web")
              ? "webSetting"
              : ""
          }`,
        ]}
        mode={"inline"}
        items={items}
        // onClick={(state) => setKeyPath(state.key)}
      />
      <Button type="primary" onClick={logoutHandler}>
        Logout
      </Button>
    </div>
  );
}
