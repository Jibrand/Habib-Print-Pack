const tones = {
  teal: "border-brand-200 bg-brand-50 text-brand-700",
  orange: "border-accent/20 bg-accent-soft text-accent-hover",
  dark: "border-ink-dark bg-ink-dark text-white",
  glass: "glass text-ink-dark",
};

/** Small pill label. */
export default function Badge({ tone = "teal", icon: Icon, className = "", children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${tones[tone]} ${className}`}
    >
      {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
      {children}
    </span>
  );
}
