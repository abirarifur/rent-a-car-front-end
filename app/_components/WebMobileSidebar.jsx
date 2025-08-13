"use client";
import { Menu } from "antd";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaCarSide } from "react-icons/fa";
import { GoPackage } from "react-icons/go";
import { MdSpaceDashboard } from "react-icons/md";
import { RiContactsBook2Fill } from "react-icons/ri";
import { SiDailydotdev } from "react-icons/si";
import { TbBrandBooking, TbCalendarMonth } from "react-icons/tb";
// import { useRouter } from "next/router";
// import { useSelector } from "react-redux";

export default function WebMobileSidebar({ onClose }) {
  const router = usePathname();
  // const user = useSelector((state) => state.user);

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
      <Link href={"/"}>Home</Link>,
      "/",
      <MdSpaceDashboard style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/about"}>About</Link>,
      "/about",
      <SiDailydotdev style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/payment"}>Payment</Link>,
      "/payment",
      <TbCalendarMonth style={{ fontSize: "18px" }} />
    ),
    getItem(
      "Our Services",
      "our-services",
      <TbCalendarMonth style={{ fontSize: "18px" }} />,
      [
        getItem(
          <Link href={"/services/daily"}>Daily Price</Link>,
          "/services/daily"
        ),

        getItem(
          <Link href={"/services/monthly"}>Monthly Price</Link>,
          "/services/monthly"
        ),
        getItem(
          <Link href={"/services/division"}>Division Price</Link>,
          "/services/division"
        ),
        getItem(
          <Link href={"/services/airport"}>Airport Price</Link>,
          "/services/airport"
        ),
      ]
    ),
    getItem(
      <Link href={"/online-booking"}>Online Booking</Link>,
      "/online-booking",
      <TbBrandBooking style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/packages"}>Packages</Link>,
      "/packages",
      <GoPackage style={{ fontSize: "18px" }} />
    ),

    getItem(
      <Link href={"/vehicles"}>Vehicles</Link>,
      "/vehicles",
      <FaCarSide style={{ fontSize: "18px" }} />
    ),
    getItem(
      <Link href={"/contact-us"}>Contact Us</Link>,
      "/contact-us",
      <RiContactsBook2Fill style={{ fontSize: "18px" }} />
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
        defaultSelectedKeys={[router]}
        defaultOpenKeys={[
          `${router.includes("/services") ? "our-services" : ""}`,
        ]}
        mode={"inline"}
        items={items}
        // onClick={(state) => setKeyPath(state.key)}
      />
    </div>
  );
}
