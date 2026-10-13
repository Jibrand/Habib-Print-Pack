import Container from "./Container";

const tones = {
  white: "bg-white",
  aqua: "bg-brand-50",
  mint: "bg-brand-100",
  fade: "bg-aqua-fade",
};

/**
 * Page section wrapper with optional vertical brochure-style label
 * and soft gradient blobs in the background.
 */
export default function Section({
  id,
  tone = "white",
  label,
  blobs = false,
  className = "",
  containerClassName = "",
  children,
  ...rest
}) {
  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden py-20 sm:py-24 lg:py-28 ${tones[tone]} ${className}`}
      {...rest}
    >
      {blobs && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-300/30 blur-3xl animate-blob" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-200/50 blur-3xl animate-blob [animation-delay:-6s]" />
        </div>
      )}

      {/* Bold vertical section label, a brochure motif (desktop only) */}
      {label && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-1/2 hidden -translate-y-1/2 select-none font-display text-xs font-extrabold uppercase tracking-[0.5em] text-brand-600/40 [writing-mode:vertical-rl] rotate-180 xl:block"
        >
          {label}
        </span>
      )}

      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
