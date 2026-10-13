import {
  BadgeDollarSign, BookOpen, Circle, Cpu, FileCheck, Handshake, Languages, Layers, Package,
  PackageCheck, Palette, PenTool, Printer, Scissors, ShieldCheck, Sparkles, Stamp, Truck, Users, Zap,
} from "lucide-react";

/**
 * Explicit icon map (keeps lucide tree-shakeable). Data files reference
 * icons by these names; add new ones here when needed.
 */
const map = {
  BadgeDollarSign, BookOpen, Cpu, FileCheck, Handshake, Languages, Layers, Package,
  PackageCheck, Palette, PenTool, Printer, Scissors, ShieldCheck, Sparkles, Stamp, Truck, Users, Zap,
};

export default function Icon({ name, ...props }) {
  const Cmp = map[name] || Circle;
  return <Cmp aria-hidden="true" {...props} />;
}
