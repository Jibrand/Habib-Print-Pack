import { images } from "./images";

/**
 * Product categories for the portfolio filter.
 */
export const productCategories = [
  { id: "all", label: "All" },
  { id: "food", label: "Food & Confectionery" },
  { id: "bakery", label: "Biscuits & Bakery" },
  { id: "wellness", label: "Health & Wellness" },
  { id: "personal-care", label: "Personal Care" },
  { id: "stationery", label: "Stationery" },
  { id: "electrical", label: "Electrical" },
  { id: "spices", label: "Spices" },
];

/**
 * Packaging samples pictured in the company profile.
 */
export const products = [
  { id: 1, title: "Confectionery Cartons", category: "food", type: "Folding Cartons", image: images.products.confectionery },
  { id: 2, title: "Display Box", category: "food", type: "Counter Display", image: images.products.display },
  { id: 3, title: "Biscuit Pack", category: "bakery", type: "Folding Carton", image: images.products.biscuits },
  { id: 4, title: "Snack & Cookie Cartons", category: "bakery", type: "Retail Cartons", image: images.products.cookies },
  { id: 5, title: "Vitamin C Cartons", category: "wellness", type: "Folding Cartons", image: images.products.supplements },
  { id: 6, title: "Baby Care Carton", category: "personal-care", type: "Retail Box", image: images.products.babyCare },
  { id: 7, title: "Personal Care Cartons", category: "personal-care", type: "Folding Cartons", image: images.products.personalCare },
  { id: 8, title: "Stationery Box", category: "stationery", type: "Retail Box", image: images.products.stationery },
  { id: 10, title: "LED Bulb Cartons", category: "electrical", type: "Folding Cartons", image: images.products.ledBulbs },
  { id: 11, title: "Spice Blend Cartons", category: "spices", type: "Folding Cartons", image: images.products.spices },
];
