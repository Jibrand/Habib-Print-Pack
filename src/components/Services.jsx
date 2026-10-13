import { motion } from "framer-motion";
import Section from "./ui/Section";
import TiltCard from "./ui/TiltCard";
import Icon from "./ui/Icon";
import SectionHeading from "./SectionHeading";
import { services } from "../data/services";

export default function Services() {
  return (
    <Section id="services" tone="aqua" label="What We Do" blobs>
      <SectionHeading
        eyebrow="What We Do"
        title="Printing, packaging & finishing under one roof"
        intro="From offset printing and die-cutting to lamination, foiling and box gluing, every step of your packaging is produced in-house."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
          >
            <TiltCard className="group h-full rounded-2xl">
              <article className="glass h-full rounded-2xl p-7 shadow-soft transition-shadow duration-300 group-hover:shadow-glow">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">{s.description}</p>
              </article>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
