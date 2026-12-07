import { images } from "./images";

/**
 * Machinery listed in the company profile.
 */
export const machineCategories = [
  { id: "printing", label: "Printing" },
  { id: "die-cutting", label: "Die-Cutting" },
  { id: "finishing", label: "Finishing" },
];

export const machines = [
  { id: "heidelberg-5c", name: "Heidelberg 5-Colour Offset", brand: "Heidelberg", spec: "5 Colour", size: "28 × 40", category: "printing", image: images.machines.fiveColourPress },
  { id: "heidelberg-gto52", name: "Heidelberg GTO-52", brand: "Heidelberg", spec: "2 Colour", size: null, category: "printing", image: images.machines.gtoPress },
  { id: "heidelberg-2c", name: "Heidelberg 2-Colour Offset", brand: "Heidelberg", spec: "2 Colour", size: "25 × 36", category: "printing", image: images.machines.twoColourPress },
  { id: "bobst-102", name: "Bobst 102 Die-Cutter", brand: "Bobst", spec: "Automatic", size: "28 × 40", category: "die-cutting", image: images.machines.bobstCutter },
  { id: "heidelberg-cylinder", name: "Heidelberg Cylinder Die-Cutter", brand: "Heidelberg", spec: "Cylinder", size: "28 × 40", category: "die-cutting", image: images.machines.cylinderCutter },
  { id: "hand-feed", name: "Hand-Feed Die-Cutter", brand: null, spec: "Hand Feed", size: "25 × 36", category: "die-cutting", image: images.machines.handFeedCutter },
  { id: "pasting-1", name: "Carton Pasting Machine 1", brand: null, spec: "Clutch Bottom", size: null, category: "finishing", image: images.machines.pastingLine },
  { id: "pasting-2", name: "Carton Pasting Machine 2", brand: null, spec: "Clutch Bottom", size: null, category: "finishing", image: images.machines.pastingFeed },
  { id: "pasting-3", name: "Carton Pasting Machine 3", brand: null, spec: "Clutch Bottom", size: null, category: "finishing", image: images.machines.pastingConveyor },
  { id: "lamination", name: "Glossy Lamination Machine", brand: null, spec: "Glossy", size: null, category: "finishing", image: images.machines.laminationMachine },
  { id: "polar", name: "Polar Paper Cutter", brand: "Polar", spec: "Paper Cutting", size: "45", category: "finishing", image: images.machines.polarCutter },
];
