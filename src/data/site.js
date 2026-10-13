/**
 * Core company information. Single source of truth for name, contact
 * details and navigation. Facts below come from the company brochure.
 */
export const site = {
  name: "Habib Print Pack Industries (Pvt) Ltd.",
  shortName: "Habib Print Pack",
  abbreviation: "HPP",
  group: "HPPL Group of Companies",
  tagline: "Eye-Catching Printing & Packaging Services",
  established: 2019,
  description:
    "A Karachi-based packaging manufacturer and commercial printer producing custom packaging boxes, folding cartons and printed materials for food, pharmaceutical, cosmetics and FMCG brands.",
  certifications: [
    { id: "iso22000", label: "ISO 22000", note: "Food Safety Management" },
    { id: "haccp", label: "HACCP", note: "Hazard Analysis & Critical Control Points" },
  ],
  certifiedBy: "SGS",

  contact: {
    phone: "03323559129",
    phoneIntl: "+923323559129",
    phoneDisplay: "0332 355 9129",
    email: "info@habibprintpack.com",
    website: "www.habibprintpack.com",
    whatsapp: "https://wa.me/923323559129",
    // TODO: confirm full street address with the client
    address: "Site Area, Karachi, Pakistan",
    addressShort: "Site Area, Karachi",
  },

  // TODO: add real social media links when provided
  social: [],
};

/** Navigation links (id must match the section id on the page). */
export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "products", label: "Products" },
  { id: "machinery", label: "Machinery" },
  { id: "clients", label: "Clients" },
  { id: "contact", label: "Contact" },
];
