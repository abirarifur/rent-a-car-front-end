//import Image from "next/image";
import Link from "next/link";
import React from "react";
// import WhatAppIcon from "@/public/icons/social.png";
// import FacebookIcon from "@/public/icons/facebook.png";
// import YoutubeIcon from "@/public/icons/youtube.png";

export default function FloatingIcons() {
  return (
    <div className="fixed bottom-0 right-5 z-[99999]">
      <span className="relative flex items-center justify-center h-[60px] w-[60px]">
        <span className="animate-ping absolute inline-flex h-2/3 w-2/3 rounded-full bg-sky-400 opacity-80"></span>
        <div className="p-2 rounded-full animate-shak">
          <Link href="https://web.facebook.com/sarkerrentacar" target="_blank">
            <img
              src={"/icons/facebook.png"}
              alt="icon"
              width={60}
              height={60}
            />
          </Link>
        </div>
      </span>
      <span className="relative flex items-center justify-center h-[60px] w-[60px]">
        <span className="animate-ping absolute inline-flex h-2/3 w-2/3 rounded-full bg-green-400 opacity-80"></span>
        <div className="p-2 rounded-full animate-shak">
          <Link href={"https://wa.me/message/5M2C4G6OKF4XP1"} target="_blank">
            <img src={"/icons/social.png"} alt="icon" width={60} height={60} />
          </Link>
        </div>
      </span>
      <span className="relative flex items-center justify-center h-[60px] w-[60px]">
        <span className="animate-ping absolute inline-flex h-2/3 w-2/3 rounded-full bg-red-400 opacity-80"></span>
        <div className="p-2 rounded-full animate-shak">
          <Link href="http://www.youtube.com/@sarkerrentacar" target="_blank">
            <img src={"/icons/youtube.png"} alt="icon" width={60} height={60} />
          </Link>
        </div>
      </span>
    </div>
  );
}
