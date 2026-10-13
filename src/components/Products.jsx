import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import Section from "./ui/Section";
import TiltCard from "./ui/TiltCard";
import SmartImage from "./ui/SmartImage";
import SectionHeading from "./SectionHeading";
import { productCategories, products } from "../data/products";

const catLabel = Object.fromEntries(productCategories.map((c) => [c.id, c.label]));

export default function Products() {
  const [filter, setFilter] = useState("all");
  const [index, setIndex] = useState(null); // lightbox index within `visible`

  const visible = useMemo(() => (filter === "all" ? products : products.filter((p) => p.category === filter)), [filter]);
  const current = index !== null ? visible[index] : null;

  // Keyboard controls for the lightbox
  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % visible.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + visible.length) % visible.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, visible.length]);

  return (
    <Section id="products" tone="white" label="Our Products">
      <SectionHeading
        eyebrow="Our Products"
        title="Custom packaging for every industry"
        intro="Folding cartons, display boxes, retail packs and corrugated shippers for food, pharma, personal care and more."
      />

      {/* Filter tabs: horizontally scrollable on small screens */}
      <div className="-mx-4 mt-10 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
        <div role="tablist" aria-label="Product categories" className="mx-auto flex w-max gap-2 rounded-full border border-brand-100 bg-brand-50 p-1.5">
          {productCategories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={`relative min-h-[44px] whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors ${
                filter === c.id ? "text-white" : "text-ink-soft hover:text-brand-700"
              }`}
            >
              {filter === c.id && <motion.span layoutId="prod-tab" className="absolute inset-0 rounded-full bg-brand-gradient shadow-glow" transition={{ type: "spring", duration: 0.5 }} />}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout className="mt-10 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <TiltCard max={6} className="rounded-2xl">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group block w-full overflow-hidden rounded-2xl border border-brand-100 bg-white text-left shadow-soft"
                  aria-label={`View ${p.title}`}
                >
                  <div className="relative overflow-hidden">
                    <SmartImage image={p.image} className="aspect-[4/3]" imgClassName="transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 flex items-center justify-center bg-brand-700/0 transition-colors duration-300 group-hover:bg-brand-700/30">
                      <ZoomIn className="h-10 w-10 scale-75 text-white opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 p-5">
                    <div>
                      <h3 className="text-lg font-bold">{p.title}</h3>
                      <p className="text-sm text-ink-muted">{p.type}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{catLabel[p.category]}</span>
                  </div>
                </button>
              </TiltCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <p className="mt-8 text-center text-xs text-ink-muted">Images shown are illustrative. Portfolio photos coming soon.</p>

      {/* Lightbox */}
      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-dark/85 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            <motion.div
              key={current.id}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white"
              onClick={(e) => e.stopPropagation()}
            >
              <SmartImage image={{ ...current.image, src: current.image.src.replace(/w=\d+/, "w=1600") }} className="aspect-[4/3] max-h-[75vh] w-full" sizes="90vw" priority />
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="text-xl font-bold">{current.title}</h3>
                  <p className="text-sm text-ink-muted">{current.type} · {catLabel[current.category]}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setIndex((index - 1 + visible.length) % visible.length)} className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 hover:bg-brand-100" aria-label="Previous">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button onClick={() => setIndex((index + 1) % visible.length)} className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 hover:bg-brand-100" aria-label="Next">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <button onClick={() => setIndex(null)} className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 shadow-soft hover:bg-white" aria-label="Close" autoFocus>
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
