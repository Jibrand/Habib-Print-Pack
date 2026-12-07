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

      <div className="mt-14 grid items-center gap-8 lg:grid-cols-2">
        <SmartImage image={images.team} className="aspect-[3/2] rounded-3xl border border-brand-100 shadow-lift" />
        <div className="grid gap-4">
          {team.map((t, i) => (
            <motion.article
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="flex items-start gap-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-soft"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
                <Icon name={t.icon} className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold">{t.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft sm:text-base">{t.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
