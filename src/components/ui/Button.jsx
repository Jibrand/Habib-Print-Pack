const variants = {
  primary: "bg-accent text-white shadow-cta hover:bg-accent-hover",
  teal: "bg-brand-gradient text-white shadow-glow hover:brightness-110",
  secondary: "glass text-ink-dark shadow-soft hover:border-brand-300 hover:text-brand-700",
  ghost: "text-brand-700 hover:bg-brand-100",
};

const sizes = {
  sm: "min-h-[44px] px-4 text-sm",
  md: "min-h-[48px] px-6 text-sm sm:text-base",
  lg: "min-h-[56px] px-8 text-base",
};

/**
 * Button / link. Renders <a> when `href` is set, else <button>.
 * Hover-lift micro-interaction built in.
 */
export default function Button({
  href,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconLeft: IconLeft,
  className = "",
  children,
  ...rest
}) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {IconLeft && <IconLeft className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {Icon && <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
    </>
  );

  return href ? (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  ) : (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
