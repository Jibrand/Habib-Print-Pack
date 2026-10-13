import { motion } from "framer-motion";
import Section from "./ui/Section";
import SectionHeading from "./SectionHeading";
import Icon from "./ui/Icon";
import SmartImage from "./ui/SmartImage";
import { sustainability } from "../data/content";
import { images } from "../data/images";

export default function Sustainability() {
  return (
    <Section id="sustainability" tone="white" label="Eco Friendly" blobs>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            eyebrow="Sustainability"
            title={sustainability.title}
            intro={sustainability.intro}
            align="left"
          />

          <ul className="mt-8 space-y-4 sm:space-y-5">
            {sustainability.points.map((point, i) => (
              <li key={i} className="flex items-center gap-4 rounded-xl border border-brand-100 bg-brand-50/50 p-4 transition-colors hover:bg-brand-50">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white shadow-sm">
                  <Icon name="Leaf" className="h-5 w-5" />
                </div>
                <span className="font-medium text-ink-dark">{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-brand-100 bg-brand-100 shadow-lift">
            <SmartImage
              image={images.misc.sustainability}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-4 sm:-left-6 rounded-2xl border border-brand-100 bg-white p-5 shadow-lift backdrop-blur-md">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500 text-white">
                <Icon name="Recycle" className="h-6 w-6" />
              </div>
              <div>
                <div className="font-display text-xl font-bold text-ink-dark">100%</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Eco-Friendly Options</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
