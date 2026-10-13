import { motion } from "framer-motion";

/** Eyebrow + heading + optional intro, animated on scroll. */
export default function SectionHeading({ eyebrow, title, intro, align = "center", className = "" }) {
  const alignment = align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex max-w-3xl flex-col gap-4 ${alignment} ${className}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
          <span className="h-px w-8 bg-brand-500" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-fluid-h2 font-bold">{title}</h2>
      {intro && <p className="text-base leading-relaxed text-ink-soft sm:text-lg">{intro}</p>}
    </motion.div>
  );
}
