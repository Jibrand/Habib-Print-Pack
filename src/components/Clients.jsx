import Section from "./ui/Section";
import SectionHeading from "./SectionHeading";
import { clients } from "../data/clients";

/** One marquee row; content is duplicated for a seamless loop. */
function Row({ items, reverse = false }) {
  return (
    <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul
        className={`flex w-max shrink-0 animate-marquee items-center gap-4 pr-4 group-hover:[animation-play-state:paused] ${reverse ? "[animation-direction:reverse]" : ""}`}
      >
        {[...items, ...items].map((c, i) => (
          <li
            key={`${c.name}-${i}`}
            aria-hidden={i >= items.length ? "true" : undefined}
            className="whitespace-nowrap rounded-xl border border-brand-100 bg-white px-6 py-4 font-display text-lg font-bold tracking-tight text-ink-muted/70 shadow-soft transition-colors duration-300 hover:border-brand-300 hover:text-brand-600 sm:text-xl"
          >
            {c.logo ? <img src={c.logo} alt={c.name} className="h-8 w-auto" loading="lazy" /> : c.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Clients() {
  const half = Math.ceil(clients.length / 2);
  return (
    <Section id="clients" tone="white" label="Our Clients">
      <SectionHeading eyebrow="Our Clients" title="Trusted by leading brands across Pakistan" intro="Satisfied customers are our key to success." />
      <div className="mt-12 space-y-4">
        <Row items={clients.slice(0, half)} />
        <Row items={clients.slice(half)} reverse />
      </div>
    </Section>
  );
}
