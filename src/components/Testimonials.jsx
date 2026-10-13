import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Section from "./ui/Section";
import SectionHeading from "./SectionHeading";
import { testimonials } from "../data/content";

export default function Testimonials() {
  return (
    <Section id="testimonials" tone="aqua" label="Testimonials" blobs>
      <SectionHeading
        eyebrow="Client Trust"
        title="What Our Partners Say"
        intro="Read how our packaging and printing solutions help brands maintain quality, compliance, and on-time shelf presence."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            {/* Top quote icon & stars */}
            <div>
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-accent">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-brand-200 transition-colors group-hover:text-brand-400" />
              </div>

              <blockquote className="mt-5 text-base leading-relaxed text-ink-soft">
                "{t.quote}"
              </blockquote>
            </div>

            {/* Author info */}
            <div className="mt-8 flex items-center gap-3 border-t border-brand-100 pt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gradient font-display text-sm font-bold text-white shadow-sm">
                {t.company.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="font-display text-sm font-bold text-ink-dark">{t.author}</div>
                <div className="text-xs text-brand-700">{t.company}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
