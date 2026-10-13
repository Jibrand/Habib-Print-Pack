/**
 * Pure-CSS 3D box. Used for the hero centrepiece and floating background boxes.
 * Size is set via the `size` prop (px). Faces use the brand teal/white palette.
 */
export default function CssBox({ size = 120, variant = "teal", className = "", style }) {
  const half = size / 2;
  const palette =
    variant === "teal"
      ? { front: "from-brand-400 to-brand-600", side: "from-brand-600 to-brand-700", top: "from-brand-200 to-brand-400" }
      : variant === "kraft"
      ? { front: "from-[#E7C9A0] to-[#C9A06B]", side: "from-[#C9A06B] to-[#A57D4C]", top: "from-[#F1DDBF] to-[#E2C08F]" }
      : { front: "from-white to-brand-50", side: "from-brand-100 to-brand-200", top: "from-white to-brand-100" };

  const face = "absolute inset-0 rounded-md border border-white/40 bg-gradient-to-br";

  return (
    <div className={`[transform-style:preserve-3d] ${className}`} style={{ width: size, height: size, ...style }} aria-hidden="true">
      <div className={`${face} ${palette.front}`} style={{ transform: `translateZ(${half}px)` }}>
        {/* Simple "printed label" detail on the front face */}
        <div className="absolute inset-x-[18%] top-[30%] h-[12%] rounded-full bg-white/70" />
        <div className="absolute inset-x-[28%] top-[50%] h-[7%] rounded-full bg-white/40" />
      </div>
      <div className={`${face} ${palette.side}`} style={{ transform: `rotateY(180deg) translateZ(${half}px)` }} />
      <div className={`${face} ${palette.side}`} style={{ transform: `rotateY(90deg) translateZ(${half}px)` }} />
      <div className={`${face} ${palette.side}`} style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }} />
      <div className={`${face} ${palette.top}`} style={{ transform: `rotateX(90deg) translateZ(${half}px)` }} />
      <div className={`${face} ${palette.side}`} style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }} />
    </div>
  );
}
