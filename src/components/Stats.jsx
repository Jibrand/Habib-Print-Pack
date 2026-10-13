import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import Container from "./ui/Container";
import { stats } from "../data/content";

/** Counts up to `to` once visible. */
function Counter({ to, from = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(from);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setVal(to);
    const start = performance.now();
    const dur = 1400;
    let raf;
    const step = (t) => {
      const p = Math.min((t - start) / dur, 1);
      setVal(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, from]);

  return <span ref={ref}>{val}</span>;
}

export default function Stats() {
  return (
    <section id="stats" aria-label="Key facts" className="relative bg-white py-10">
      <Container>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-brand-100 bg-brand-100 shadow-soft sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <li key={s.id} className={`bg-white px-4 py-6 text-center sm:py-8 ${i === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}>
              <p className="font-display text-2xl font-extrabold text-brand-700 sm:text-3xl">
                {s.counter ? <Counter to={s.value} from={s.value > 1000 ? s.value - 40 : 0} /> : s.value}
                {s.suffix}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ink-muted sm:text-sm">{s.label}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
