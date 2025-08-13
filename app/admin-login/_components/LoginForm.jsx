"use client";
//import Image from "next/image";
import React, { useState } from "react";
// import Logo from "@/public/images/logo-1.jpg";
import { Button, Form, Input, notification } from "antd";
import { useRouter } from "next/navigation";
import axios from "axios";
import Cookies from "js-cookie";

axios.defaults.withCredentials = true; // Ensure cookies are sent with requests
axios.defaults.baseURL = "https://api.sarkerrentacar.com.bd";

export default function LoginForm() {
  const [loader, setLoader] = useState(false);
  const router = useRouter();
  const [form] = Form.useForm();

  async function formSubmit(values) {
    setLoader(true);
    try {
      const response = await fetch(`${process.env.API_URL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: values.email,
          password: values.password,
        }),
      });

      if (!response.ok) {
        throw new Error("Login failed");
      }

      const data = await response.json(); // Get the response data
      const { token } = data;
      Cookies.set("Authorization", token);
      notification.success({
        message: "login successful",
      });
      router.push("/admin/dashboard");
      setLoader(false);
    } catch (error) {
      notification.error({
        message: "login Unsuccessful",
      });
      setLoader(false);
    }
  }
  return (
    <div className="flex justify-center items-center w-full h-screen">
      <div className="shadow-info w-10/12 sm:w-6/12 lg:w-4/12 xl:w-3/12 p-6 space-y-6 rounded-xl">
        <img
          src={"/images/logo-1.jpg"}
          alt="logo"
          width={100}
          height={100}
          className="m-auto"
        />
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold">Login</h2>
          <Form
            layout={"vertical"}
            requiredMark={false}
            onFinish={formSubmit}
            form={form}
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                {
                  required: true,
                  message: "Please input your email!",
                },
              ]}
            >
              <Input type="text" placeholder="Email" className="w-full h-12" />
            </Form.Item>
            <Form.Item
              label="Password"
              name="password"
              rules={[
                {
                  required: true,
                  message: "Please input your Password!",
                },
              ]}
            >
              <Input
                type="password"
                placeholder="Password"
                className="w-full h-12"
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              className="w-full mt-1"
              loading={loader}
            >
              Submit
            </Button>
          </Form>
        </div>
      </div>
    </div>
  );
}
