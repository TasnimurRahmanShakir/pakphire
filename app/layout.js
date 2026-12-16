import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import { Providers } from "@/lib/providers";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Hillside Shipping Services | Veylora Cargo Services LLC",
  description:
    "Authorized FedEx, UPS & DHL Shipping, Packing & Mailing Supplies, Passport & Online Notary Services, Design, Printing, Custom Apparel, and 3PL Warehouse Support.",
  icons: {
    icon: "/metaLogo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning={true}
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        <Providers>
          {children}
          <Toaster position="top-right" richColors closeButton duration={1000} />
        </Providers>
      </body>
    </html>
  );
}
