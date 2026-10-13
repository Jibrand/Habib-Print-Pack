/** Rounded card surface. `glass` for frosted look, `hover` for lift. */
export default function Card({ as: Tag = "div", glass = false, hover = false, className = "", children, ...rest }) {
  return (
    <Tag
      className={`rounded-2xl border shadow-soft ${
        glass ? "glass" : "border-brand-100 bg-white"
      } ${hover ? "transition-all duration-300 hover:-translate-y-1 hover:shadow-lift" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
