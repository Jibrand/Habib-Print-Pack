/** Animated SVG wave divider placed at the bottom/top edge of a section. */
export default function WaveDivider({ fill = "#F4FBFB", flip = false, className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 ${flip ? "top-0 rotate-180" : "bottom-0"} overflow-hidden leading-[0] ${className}`}>
      <svg className="relative block h-12 w-[200%] animate-[marquee_18s_linear_infinite] sm:h-16" viewBox="0 0 2400 100" preserveAspectRatio="none">
        <path
          fill={fill}
          d="M0 60 C200 20 400 100 600 60 S1000 20 1200 60 S1600 100 1800 60 S2200 20 2400 60 V100 H0 Z"
        />
      </svg>
    </div>
  );
}
