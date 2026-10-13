import { motion } from "framer-motion";
import Section from "./ui/Section";
import SectionHeading from "./SectionHeading";
import Icon from "./ui/Icon";
import { qa } from "../data/content";

export default function QA() {
  return (
    <Section id="quality" tone="aqua" label="Quality Standards" blobs>
      <SectionHeading
        eyebrow="Quality Assurance"
        title={qa.title}
        intro={qa.intro}
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {qa.points.map((point, i) => (
          <motion.article
            key={point.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                <Icon name="CheckCircle" className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink-dark">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{point.text}</p>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-brand-50 pt-4 text-xs font-semibold text-brand-600">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span>Certified Standard</span>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
