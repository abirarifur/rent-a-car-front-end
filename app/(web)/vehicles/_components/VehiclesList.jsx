"use client";
import Wrapper from "@/app/_components/Wrapper";
import CarCard from "@/app/_components/cards/CarCard";
import { Select } from "antd";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function VehiclesList({ showPackage, carTypeId }) {
  const [carList, setCarList] = useState([]);
  const [carTypeIdData, setTypeIdData] = useState(carTypeId);
  const cars = useSelector((state) => state.cars);
  const carTypes = useSelector((state) => state.carType);

  useEffect(() => {
    if (!carTypeId) {
      setCarList(cars);
    } else {
      const data = cars.filter((car) => car.carTypeId === Number(carTypeId));
      setCarList(data);
    }
  }, [carTypeId, cars, carTypeIdData]);

  useEffect(() => {
    if (!carTypeIdData) {
      setCarList(cars);
    } else {
      const data = cars.filter(
        (car) => car.carTypeId === Number(carTypeIdData)
      );
      setCarList(data);
    }
  }, [carTypeIdData]);

  const handleChange = (value) => {
    if (value === "all") {
      setTypeIdData(null);
      return;
    }
    setTypeIdData(value);
  };

  return (
    <Wrapper>
      <div className="max-w-[1400px] w-full m-auto flex gap-2 items-center mb-4">
        <p>Search By Car Type:</p>
        <Select
          defaultValue="ALL"
          style={{ width: 220 }}
          onChange={handleChange}
          options={[
            { value: "all", label: "ALL" },
            ...(carTypes
              ? carTypes.map((item) => {
                  return { value: item.id, label: item.title };
                })
              : []),
          ]}
        />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 xl:grid-cols-5 max-w-[1400px] w-full m-auto min-h-[50vh]">
        {carList?.map((item) => {
          return (
            <div onClick={() => showPackage(item)} key={item.id}>
              <CarCard data={item} />
            </div>
          );
        })}
      </div>
    </Wrapper>
  );
}
