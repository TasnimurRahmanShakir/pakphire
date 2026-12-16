import React from "react";
import Image from "next/image";
import {
  deliveryCartonService,
  designNotaryPassportService,
  printingBusinessService,
  graphicsApparelService,
  threePLService,
  warehouseSupportService,
} from "@/Constants/ServiceItems";
import ServiceCard from "./UI/ServiceCard";

export default function Services() {
  return (
    <section id="services" className="w-full bg-white relative z-10">
      {/* Authorized Carriers Strip */}
      <div className="w-full bg-[#f8fafc] border-b border-gray-200 py-8 px-4">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-16">
          <span className="text-sm md:text-base font-bold uppercase tracking-wider text-gray-700">
            Authorized Shipping Partners
          </span>
          <Image
            src="/CompanyIcon/FedEx.png"
            alt="FedEx"
            width={160}
            height={64}
            className="h-14 md:h-16 w-auto object-contain"
          />
          <Image
            src="/CompanyIcon/ups.png"
            alt="UPS"
            width={80}
            height={64}
            className="h-14 md:h-16 w-auto object-contain"
          />
          <div className="bg-[#FFCC00] px-6 py-2.5 rounded-md font-black italic tracking-tight text-[#D40511] text-2xl md:text-3xl leading-none shadow-sm">
            DHL
          </div>
        </div>
      </div>

      <ServiceCard
        id="shipping-supplies"
        items={deliveryCartonService}
        align="md:flex-row"
        image="/images/ServiceThree.jpg"
        header={true}
      />
      <ServiceCard
        id="design-notary"
        items={designNotaryPassportService}
        align="md:flex-row-reverse"
        image="/images/design-notary-passport.jpg"
        bgColor="bg-[#e3ebf5]"
      />
      <ServiceCard
        id="printing-business"
        items={printingBusinessService}
        align="md:flex-row"
        image="/images/printing-business.jpg"
      />
      <ServiceCard
        id="graphics-apparel"
        items={graphicsApparelService}
        align="md:flex-row-reverse"
        image="/images/graphics-apparel.jpg"
        bgColor="bg-[#e3ebf5]"
      />
      <ServiceCard
        id="3pl-services"
        items={threePLService}
        align="md:flex-row"
        image="/images/ServiceFour.png"
      />
      <ServiceCard
        id="warehouse-support-summary"
        items={warehouseSupportService}
        align="md:flex-row-reverse"
        image="/images/ServiceFive.jpg"
        bgColor="bg-[#e3ebf5]"
      />
    </section>
  );
}
