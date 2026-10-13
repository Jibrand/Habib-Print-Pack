import { motion } from "framer-motion";
import { Eye, Target, Check, Quote, UserRound } from "lucide-react";
import Section from "./ui/Section";
import Card from "./ui/Card";
import SmartImage from "./ui/SmartImage";
import SectionHeading from "./SectionHeading";
import { about } from "../data/content";
import { images } from "../data/images";
import { site } from "../data/site";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

export default function About() {
  return (
    <Section id="about" tone="white" label="About Us" blobs>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Image collage */}
        <motion.div {...reveal} className="relative order-2 lg:order-1">
          <SmartImage image={images.about.facility} className="aspect-[4/5] rounded-3xl shadow-lift sm:aspect-[4/3] lg:aspect-[4/5]" sizes="(min-width:1024px) 40vw, 100vw" />
          <div className="absolute -bottom-6 -right-2 w-1/2 overflow-hidden rounded-2xl border-4 border-white shadow-lift sm:-right-6">
            <SmartImage image={images.about.warehouse} className="aspect-square" sizes="25vw" />
          </div>
          <div className="glass absolute -left-2 top-6 rounded-2xl px-5 py-4 shadow-lift sm:-left-6">
            <p className="font-display text-3xl font-extrabold text-brand-700">{site.established}</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Established</p>
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <SectionHeading align="left" eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-6 space-y-4 text-ink-soft">
            {about.story.map((p, i) => (
              <motion.p key={i} {...reveal} transition={{ duration: 0.5, delay: i * 0.08 }} className="leading-relaxed">
                {p}
              </motion.p>
            ))}
          </div>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="mt-20 grid gap-6 lg:grid-cols-2">
        <motion.div {...reveal}>
          <Card className="relative h-full overflow-hidden bg-brand-gradient p-8 text-white sm:p-10">
            <div aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
            <Eye className="h-10 w-10 text-white/90" aria-hidden="true" />
            <h3 className="mt-5 text-fluid-h3 font-bold text-white">Our Vision</h3>
            <p className="mt-3 text-lg leading-relaxed text-white/90">{about.vision}</p>
          </Card>
        </motion.div>
        <motion.div {...reveal} transition={{ duration: 0.5, delay: 0.1 }}>
          <Card glass className="h-full p-8 sm:p-10">
            <Target className="h-10 w-10 text-brand-600" aria-hidden="true" />
            <h3 className="mt-5 text-fluid-h3 font-bold">Our Mission</h3>
            <ul className="mt-4 space-y-3">
              {about.mission.map((m) => (
                <li key={m} className="flex gap-3 text-ink-soft">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100">
                    <Check className="h-3 w-3 text-brand-700" aria-hidden="true" />
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>

      {/* Chairman's message */}
      <motion.figure {...reveal} className="relative mt-12 overflow-hidden rounded-3xl border border-brand-100 bg-brand-50 p-8 sm:p-12">
        <Quote className="absolute right-6 top-6 h-20 w-20 text-brand-200" aria-hidden="true" />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center">
          {/* TODO: replace placeholder avatar with chairman's real photo */}
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white shadow-soft ring-4 ring-brand-200" role="img" aria-label="Chairman photo placeholder">
            <UserRound className="h-12 w-12 text-brand-500" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">Chairman&apos;s Message</p>
            <blockquote className="mt-3 text-base leading-relaxed text-ink sm:text-lg">“{about.chairman.message}”</blockquote>
            <figcaption className="mt-4 text-sm">
              <span className="font-semibold text-ink-dark">{about.chairman.name}</span>
              <span className="text-ink-muted"> · {about.chairman.title}</span>
            </figcaption>
          </div>
        </div>
      </motion.figure>
    </Section>
  );
}
