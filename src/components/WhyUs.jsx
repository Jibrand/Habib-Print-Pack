import { motion } from "framer-motion";
import Section from "./ui/Section";
import Icon from "./ui/Icon";
import SectionHeading from "./SectionHeading";
import { whyUs } from "../data/content";

export default function WhyUs() {
  return (
    <Section id="why-us" tone="aqua" label="Why Choose Us" blobs>
      <SectionHeading
        eyebrow="Why Choose Us"
        title="The people, equipment and attitude to exceed expectations"
        intro="We match and exceed the quality requirements and timelines our clients need."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {whyUs.map((f, i) => (
          <motion.article
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
            className="group relative overflow-hidden rounded-2xl border border-brand-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            {/* Diagonal accent (brochure motif) */}
            <span aria-hidden="true" className="absolute -right-8 -top-8 h-24 w-24 rotate-45 bg-brand-100 transition-colors duration-300 group-hover:bg-brand-200" />
            <span className={`relative flex h-12 w-12 items-center justify-center rounded-xl ${i === 0 ? "bg-accent text-white" : "bg-brand-50 text-brand-700"}`}>
              <Icon name={f.icon} className="h-6 w-6" />
            </span>
            <h3 className="relative mt-5 text-lg font-bold">{f.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">{f.text}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
