export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Services",
    href: "/services",
    isDropdown: true,
    subItems: [
      {
        id: 1,
        name: "Shipping & Supplies",
        href: "/services#shipping-supplies",
      },
      {
        id: 2,
        name: "Passport & Notary",
        href: "/services#design-notary",
      },
      {
        id: 3,
        name: "Printing & Design",
        href: "/services#printing-business",
      },
      {
        id: 4,
        name: "Graphics & Apparel",
        href: "/services#graphics-apparel",
      },
      {
        id: 5,
        name: "3PL Services",
        href: "/services#3pl-services",
      },
      {
        id: 6,
        name: "Courier & Delivery",
        href: "/services/courier-delivery",
      },
      {
        id: 7,
        name: "Warehouse Support",
        href: "/services/warehouse-support",
      },
    ],
  },
  { name: "Products", href: "/products" },
  { name: "Media", href: "/media" },
  { name: "Payment", href: "/payment" },
  { name: "Contact", href: "/contact" },
];
