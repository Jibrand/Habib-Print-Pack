import { motion } from "framer-motion";
import Section from "./ui/Section";
import Icon from "./ui/Icon";
import SmartImage from "./ui/SmartImage";
import SectionHeading from "./SectionHeading";
import { team } from "../data/content";
import { images } from "../data/images";

export default function Team() {
  return (
    <Section id="team" tone="white" label="Our Team">
      <SectionHeading
        eyebrow="Our Team"
        title="Talented people who treat you as part of the team"
        intro="Every member at HPP goes the extra mile to understand your needs and deliver the best quality."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {team.map((t, i) => (
          <motion.article
            key={t.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="group overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <div className="relative">
              <SmartImage image={images.team[t.id]} className="aspect-[16/10]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute -bottom-6 left-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
                <Icon name={t.icon} className="h-6 w-6" />
              </span>
            </div>
            <div className="p-6 pt-10">
              <h3 className="text-lg font-bold">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">{t.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
