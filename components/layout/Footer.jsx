"use client";
import React from "react";

import ContactLabel from "../UI/ContactLabel";
import SocialIcon from "../UI/SocialIcon";

import {
  FaHome,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaWhatsapp,
  FaYoutube,
  FaTwitter,
  FaInstagram,
  FaPinterestP,
} from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  // Common class for links to ensure consistency
  const linkHoverClasses =
    "block transition-all duration-300 hover:text-primary hover:translate-x-2";

  const footerLinks = [
    { title: "About us", link: "/about" },
    { title: "Privacy Policy", link: "/privacy-policy" },
    { title: "Terms & Conditions", link: "/terms-conditions" },
    { title: "Refund and Returns Policy", link: "/refund-return-policy" },
    { title: "Reviews and Testimonials", link: "/#testimonials" },
  ];

  return (
    <footer className="bg-[#f9f9f9] relative z-10 text-gray-600 text-sm">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Contact Us */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="Hillside Shipping Services - Veylora Cargo Services LLC"
                width={220}
                height={48}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <div>
              <h3 className="text-gray-900 font-bold uppercase tracking-wide relative inline-block after:content-[''] after:block after:w-10 after:h-0.5 after:bg-primary after:mt-2">
                Contact Us
              </h3>
            </div>

            {/* Address */}
            <div>
              <ContactLabel icon={<FaHome />} text="Address" />
              <div className="pl-1 mt-2 leading-relaxed">
                <p className="font-medium text-gray-800">
                  Hillside Shipping Services (Veylora Cargo Services LLC)
                </p>
                <p>184-04 Hillside Ave,</p>
                <p>Jamaica, NY 11432</p>
              </div>
            </div>

            {/* Hotline */}
            <Link
              href="https://wa.me/+19296096538"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ContactLabel icon={<FaPhoneAlt />} text="Hotline" />
              <p className="pl-1 mt-1">+1 929-609-6538</p>
            </Link>

            {/* Email */}
            <div>
              <ContactLabel icon={<FaEnvelope />} text="Email" />
              <div className="pl-1 mt-1 space-y-1">
                <a
                  href="mailto:info@veyloracargoservices.com"
                  className="block hover:text-primary transition-colors"
                >
                  info@veyloracargoservices.com
                </a>
                <a
                  href="mailto:support@veyloracargoservices.com"
                  className="block hover:text-primary transition-colors"
                >
                  support@veyloracargoservices.com
                </a>
              </div>
            </div>

            {/* Open Time */}
            <div>
              <ContactLabel icon={<FaClock />} text="Open Time" />
              <p className="pl-1 mt-1">Sunday – Saturday (9AM – 9 PM)</p>
            </div>

            {/* Social Media Icons */}
            {/* <div className="flex flex-wrap gap-2 pt-2">
              <SocialIcon color="bg-[#3b5998]" icon={<FaFacebookF />} />
              <SocialIcon color="bg-[#25D366]" icon={<FaWhatsapp />} />
              <SocialIcon color="bg-[#FF0000]" icon={<FaYoutube />} />
              <SocialIcon color="bg-[#1DA1F2]" icon={<FaTwitter />} />
              <SocialIcon color="bg-[#C13584]" icon={<FaInstagram />} />
              <SocialIcon color="bg-[#E60023]" icon={<FaPinterestP />} />
            </div> */}
          </div>

          {/* Column 2: Payment Details */}
          <div>
            <h3 className="text-gray-900 font-bold uppercase tracking-wide relative inline-block after:content-[''] after:block after:w-10 after:h-0.5 after:bg-primary after:mt-2 mb-6">
              Payment Details
            </h3>
            {/* Applied hover effect here */}
            <Link
              href="/payment"
              className={`cursor-pointer ${linkHoverClasses}`}
            >
              USA Bank Details
            </Link>
          </div>

          {/* Column 3: Our Stores */}
          <div>
            <h3 className="text-gray-900 font-bold uppercase tracking-wide relative inline-block after:content-[''] after:block after:w-10 after:h-0.5 after:bg-primary after:mt-2 mb-6">
              Our Stores
            </h3>
            <ul className="space-y-3">
              {["Jamaica Branch"].map((item) => (
                <li key={item}>
                  {/* Applied hover effect here */}
                  <Link
                    href="services/warehouse-support#jamaica-1"
                    className={linkHoverClasses}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Useful Links */}
          <div>
            <h3 className="text-gray-900 font-bold uppercase tracking-wide relative inline-block after:content-[''] after:block after:w-10 after:h-0.5 after:bg-primary after:mt-2 mb-6">
              Useful Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((item) => (
                <li key={item.title}>
                  {/* Applied hover effect here */}
                  <Link href={item.link} className={linkHoverClasses}>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#111] text-[#999] py-6 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center space-y-2">
          <p>Copyright © 2026 • Hillside Shipping Services | Veylora Cargo Services LLC • All Rights Reserved</p>
          <p>
            Website Design, Development & SEO Consulting Services by{" "}
            <a href="#" className="text-[#007bff] hover:underline">
              Jolforing
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
