import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Ruler, Cog } from "lucide-react";
import Section from "./ui/Section";
import TiltCard from "./ui/TiltCard";
import SmartImage from "./ui/SmartImage";
import WaveDivider from "./ui/WaveDivider";
import SectionHeading from "./SectionHeading";
import { machineCategories, machines } from "../data/machines";

export default function Machinery() {
  const [tab, setTab] = useState(machineCategories[0].id);
  const list = machines.filter((m) => m.category === tab);

  return (
    <Section id="machinery" tone="mint" label="Our Facility" blobs className="pb-28 sm:pb-32">
      <SectionHeading
        eyebrow="Our Facility"
        title="Modern machinery, in-house production"
        intro="Heidelberg offset presses, Bobst die-cutting and dedicated finishing lines give us full control over quality and timelines."
      />

      <div role="tablist" aria-label="Machine categories" className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-1.5 rounded-2xl border border-white/70 bg-white/60 p-1.5 shadow-soft backdrop-blur">
        {machineCategories.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={tab === c.id}
            onClick={() => setTab(c.id)}
            className={`relative min-h-[44px] rounded-xl px-2 text-sm font-semibold transition-colors ${tab === c.id ? "text-white" : "text-ink-soft hover:text-brand-700"}`}
          >
            {tab === c.id && <motion.span layoutId="mach-tab" className="absolute inset-0 rounded-xl bg-ink-dark" transition={{ type: "spring", duration: 0.5 }} />}
            <span className="relative">{c.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.ul
          key={tab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((m) => (
            <li key={m.id}>
              <TiltCard max={6} className="group h-full rounded-2xl">
                <article className="h-full overflow-hidden rounded-2xl border border-white/70 bg-white shadow-soft transition-shadow group-hover:shadow-lift">
                  <div className="relative">
                    <SmartImage image={m.image} className="aspect-[16/10]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700 backdrop-blur">
                      {machineCategories.find((c) => c.id === m.category)?.label}
                    </span>
                  </div>
                  <div className="p-6">
                    {m.brand && <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">{m.brand}</p>}
                    <h3 className="mt-1 text-lg font-bold">{m.name}</h3>
                    <div className="mt-4 flex flex-wrap gap-2 text-sm">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-1.5 text-ink-soft">
                        <Cog className="h-4 w-4 text-brand-600" aria-hidden="true" /> {m.spec}
                      </span>
                      {m.size && (
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-1.5 text-ink-soft">
                          <Ruler className="h-4 w-4 text-brand-600" aria-hidden="true" /> Size {m.size}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>

      <p className="mt-8 text-center text-xs text-ink-muted">Machine photos are representative. Facility photos coming soon.</p>
      <WaveDivider fill="#FFFFFF" />
    </Section>
  );
}
