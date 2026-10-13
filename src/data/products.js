import { images } from "./images";

/**
 * Product categories for the portfolio filter.
 */
export const productCategories = [
  { id: "all", label: "All" },
  { id: "food", label: "Food & Confectionery" },
  { id: "bakery", label: "Biscuits & Bakery" },
  { id: "pharma", label: "Pharma" },
  { id: "personal-care", label: "Personal Care" },
  { id: "stationery", label: "Stationery" },
  { id: "electrical", label: "Electrical" },
  { id: "spices", label: "Spices" },
];

/**
 * Portfolio items. Generic labels only, no client brand names.
 * Images are temporary stock (see images.js).
 */
export const products = [
  { id: 1, title: "Confectionery Box", category: "food", type: "Folding Carton", image: images.products.confectionery },
  { id: 2, title: "Display Box", category: "food", type: "Counter Display", image: images.products.displayBox },
  { id: 3, title: "Biscuit Pack", category: "bakery", type: "Folding Carton", image: images.products.biscuits },
  { id: 4, title: "Cookie Carton", category: "bakery", type: "Retail Box", image: images.products.cookies },
  { id: 5, title: "Pharma Carton", category: "pharma", type: "Folding Carton", image: images.products.pharma },
  { id: 6, title: "Cosmetics Box", category: "personal-care", type: "Retail Box", image: images.products.cosmetics },
  { id: 7, title: "Skincare Carton", category: "personal-care", type: "Folding Carton", image: images.products.skincare },
  { id: 8, title: "Stationery Box", category: "stationery", type: "Retail Box", image: images.products.stationery },
  { id: 9, title: "Stationery Pack", category: "stationery", type: "Display Box", image: images.products.stationery2 },
  { id: 10, title: "LED Bulb Box", category: "electrical", type: "Folding Carton", image: images.products.electrical },
  { id: 11, title: "Spice Box", category: "spices", type: "Folding Carton", image: images.products.spices },
  { id: 12, title: "Masala Carton", category: "spices", type: "Retail Box", image: images.products.spices2 },
  { id: 13, title: "Shipper Box", category: "food", type: "Corrugated Shipper", image: images.products.shipper },
];
