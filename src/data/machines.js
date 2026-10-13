import { images } from "./images";

/**
 * Machinery list, from the brochure (pages 16–19).
 * Photos are generic stock until real machine photos are provided.
 */
export const machineCategories = [
  { id: "printing", label: "Printing" },
  { id: "die-cutting", label: "Die-Cutting" },
  { id: "finishing", label: "Finishing" },
];

export const machines = [
  { id: "heidelberg-5c", name: "Heidelberg 5-Colour Offset", brand: "Heidelberg", spec: "5 Colour", size: "28 × 40", category: "printing", image: images.machines.printing },
  { id: "heidelberg-gto52", name: "Heidelberg GTO-52", brand: "Heidelberg", spec: "2 Colour", size: null, category: "printing", image: images.machines.printing2 },
  { id: "heidelberg-2c", name: "Heidelberg 2-Colour Offset", brand: "Heidelberg", spec: "2 Colour", size: "25 × 36", category: "printing", image: images.machines.printing },
  { id: "bobst-102", name: "Bobst 102 Die-Cutter", brand: "Bobst", spec: "Automatic", size: "28 × 40", category: "die-cutting", image: images.machines.dieCutting },
  { id: "heidelberg-cylinder", name: "Heidelberg Cylinder Die-Cutter", brand: "Heidelberg", spec: "Cylinder", size: "28 × 40", category: "die-cutting", image: images.machines.printing2 },
  { id: "hand-feed", name: "Hand-Feed Die-Cutter", brand: null, spec: "Hand Feed", size: "25 × 36", category: "die-cutting", image: images.machines.dieCutting },
  { id: "pasting", name: "Pasting Machines (×3)", brand: null, spec: "Clutch Bottom", size: null, category: "finishing", image: images.machines.finishing },
  { id: "lamination", name: "Glossy Lamination Machine", brand: null, spec: "Glossy", size: null, category: "finishing", image: images.machines.lamination },
  { id: "polar", name: "Polar Paper Cutter", brand: "Polar", spec: "Paper Cutting", size: "45", category: "finishing", image: images.machines.cutting },
];
