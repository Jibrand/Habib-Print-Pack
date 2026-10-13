import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, ShieldCheck, Eye } from "lucide-react";
import Container from "./ui/Container";
import Button from "./ui/Button";
import Badge from "./ui/Badge";
import WaveDivider from "./ui/WaveDivider";
import { hero } from "../data/content";
import { site } from "../data/site";

const Hero3D = lazy(() => import("./Hero3D"));

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" } }),
};

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-aqua-fade pb-24 pt-28 sm:pt-32 lg:pb-32 lg:pt-40">
      {/* Gradient mesh + diagonal cut (brochure motif) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-20 h-[28rem] w-[28rem] rounded-full bg-brand-200/60 blur-3xl animate-blob" />
        <div className="absolute right-[-10rem] top-24 h-[32rem] w-[32rem] rounded-full bg-brand-300/30 blur-3xl animate-blob [animation-delay:-8s]" />
        <div className="absolute -right-40 top-0 hidden h-full w-[55%] -skew-x-12 bg-gradient-to-b from-brand-100/70 to-transparent lg:block" />
        <div className="absolute inset-0 bg-[radial-gradient(#17B1B1_1px,transparent_1px)] opacity-[0.07] [background-size:22px_22px]" />
      </div>

      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div className="text-center lg:text-left">
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <Badge tone="glass" className="shadow-soft">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              {hero.eyebrow} · Est. {site.established}
            </Badge>
          </motion.div>

          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1} className="mt-6 text-fluid-hero font-extrabold">
            {hero.titleStart} <span className="text-gradient">{hero.titleHighlight}</span> {hero.titleEnd}
          </motion.h1>

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg lg:mx-0">
            {hero.subtitle}
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Button href="#contact" size="lg" icon={ArrowRight}>Request a Quote</Button>
            <Button href="#products" size="lg" variant="secondary" iconLeft={Eye}>View Our Work</Button>
          </motion.div>

          <motion.ul variants={fadeUp} initial="hidden" animate="show" custom={4} className="mt-10 flex flex-wrap justify-center gap-3 lg:justify-start" aria-label="Certifications">
            {site.certifications.map((c) => (
              <li key={c.id}>
                <Badge tone="glass" icon={ShieldCheck} className="py-2 shadow-soft">{c.label}</Badge>
              </li>
            ))}
            <li><Badge tone="orange" className="py-2">Certified by {site.certifiedBy}</Badge></li>
          </motion.ul>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <Suspense fallback={<div className="mx-auto aspect-square w-full max-w-[22rem] rounded-full bg-brand-200/40 blur-2xl" />}>
            <Hero3D />
          </Suspense>
        </motion.div>
      </Container>

      <a href="#stats" className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-ink-muted hover:text-brand-700 lg:flex" aria-label="Scroll down">
        Scroll
        <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
      </a>

      <WaveDivider fill="#FFFFFF" />
    </section>
  );
}
