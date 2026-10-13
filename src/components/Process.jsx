import { motion } from "framer-motion";
import Section from "./ui/Section";
import Icon from "./ui/Icon";
import SectionHeading from "./SectionHeading";
import { process } from "../data/content";

export default function Process() {
  return (
    <Section id="process" tone="white" label="Process">
      <SectionHeading eyebrow="How We Work" title="From concept to delivery" intro="A streamlined production flow, managed end to end by one team." />

      <ol className="relative mt-16 grid gap-10 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {/* Connecting line (desktop) */}
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute left-[8%] right-[8%] top-8 hidden h-0.5 origin-left bg-gradient-to-r from-brand-200 via-brand-500 to-brand-200 lg:block"
        />
        {process.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.12 }}
            className="relative flex flex-col items-center text-center"
          >
            <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-white bg-brand-gradient text-white shadow-glow">
              <Icon name={step.icon} className="h-7 w-7" />
              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">{i + 1}</span>
            </span>
            <h3 className="mt-5 text-base font-bold">{step.title}</h3>
            <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-ink-soft">{step.text}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
