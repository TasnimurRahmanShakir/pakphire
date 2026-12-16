import React from "react";
import Image from "next/image";
import Button from "@/components/UI/Button";

export const metadata = {
  title: "About Us | Hillside Shipping Services - Veylora Cargo Services LLC",
  description:
    "About Hillside Shipping Services & Veylora Cargo Services LLC — FedEx, UPS & DHL shipping, packing supplies, print & design, passport & online notary, and 3PL warehouse support.",
};

export default function AboutUs() {
  const teamMembers = [
    {
      name: "Kashif Arif",
      role: "Managing Member",
      image: "/team/Kashif-Arif.png",
    },

    {
      name: "Afshan Omar",
      role: "Managing Member",
      image: "/team/Afshan-Omar.png",
    },
    {
      name: "Asif Omar",
      role: "Member",
      image: "/team/Asif-Omar.png",
    },
  ];

  return (
    <section className="container mx-auto py-12">
      <div className="pb-12 w-full lg:w-[80%] mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-center">About Us</h1>
        <p className="text-lg text-clip">
          <span className="font-semibold">
            Hillside Shipping Services (Veylora Cargo Services LLC)
          </span>{" "}
          is your trusted one-stop shipping, printing, business, and 3PL
          logistics center in Jamaica, NY. Our mission is simple: help
          individuals and businesses save time, cut costs, and get everything
          done smoothly under one roof. <br />
          <br /> From authorized{" "}
          <span className="font-semibold">FedEx, UPS, and DHL</span> shipping,
          packing &amp; mailing supplies, passport services, and online notary to
          custom design, document printing, banners, signs, specialty graphics,
          custom apparel, and full 3PL warehouse support, we deliver fast,
          accurate, and dependable service backed by{" "}
          <span className="font-semibold">dedicated customer support</span>.
        </p>

        {/* <Button
          href="/company-profile.pdf"
          target="_blank"
          variant="primary"
          className="mt-4"
        >
          Download Company Profile
        </Button> */}
      </div>

      <div className="w-full lg:w-[80%] mx-auto py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">What We Do</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-md text-center border border-gray-100">
            <h3 className="text-xl font-bold text-[#1e388c] mb-3">Delivery</h3>
            <p className="text-gray-600">
              Timely, secure shipping services across the USA.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center border border-gray-100">
            <h3 className="text-xl font-bold text-[#1e388c] mb-3">Pick-Pack</h3>
            <p className="text-gray-600">
              Accurate, efficient, and streamlined order fulfillment.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center border border-gray-100">
            <h3 className="text-xl font-bold text-[#1e388c] mb-3">Drop-Off</h3>
            <p className="text-gray-600">
              Hassle-free handling of client shipments.
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Additional Support Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-[#1e388c] mr-3 mt-1">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                  </span>
                  <span className="text-lg text-gray-700">
                    Passport Services &amp; Online Notary
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1e388c] mr-3 mt-1">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                  </span>
                  <span className="text-lg text-gray-700">
                    Design, Document Printing, Banners, Signs &amp; Custom Apparel
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1e388c] mr-3 mt-1">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                  </span>
                  <span className="text-lg text-gray-700">
                    Packing, Mailing Supplies &amp; 3PL Warehouse Support
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <p className="text-gray-700 leading-relaxed">
                We work closely with trusted carriers, including{" "}
                <span className="font-bold text-[#1e388c]">FedEx</span>,{" "}
                <span className="font-bold text-[#1e388c]">UPS</span>, and{" "}
                <span className="font-bold text-[#1e388c]">DHL</span>, to
                guarantee reliability and worldwide coverage.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* <hr className="w-full h-[2px] border-[#1e388c] mx-auto lg:w-[80%] pb-10" />
      <div>
        <h1 className="text-3xl font-bold mb-4 text-center">
          Our Management
        </h1>

        <div className="relative mt-20 grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-20 lg:gap-12 w-full lg:w-[90%] mx-auto px-4">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white h-[200px] shadow-card rounded-xl p-6 pt-20 text-center relative shadow-lg"
            >
              <hr className="absolute top-0 left-0 w-full border-[#1e388c] border-4 mx-auto overflow-hidden " />

              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-28 h-28 bg-gray-200 rounded-2xl border-4 border-white shadow-md overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">
                {member.name}
              </h3>
              <p className="text-gray-500 font-medium text-sm uppercase tracking-wide">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div> */}
    </section>
  );
}
