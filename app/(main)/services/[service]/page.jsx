import React from "react";
import { notFound } from "next/navigation";
import CourierDelivery from "./CourierDelivery";
import WarehouseSupport from "./WarehouseSupport";

export default async function Page({ params }) {
  const { service } = await params;

  const validServices = [
    "courier-delivery",
    "warehouse-support",
  ];

  if (!validServices.includes(service)) {
    return notFound();
  }

  return (
    <>
      {service === "courier-delivery" && <CourierDelivery />}
      {service === "warehouse-support" && <WarehouseSupport />}
    </>
  );
}
