import { useEffect, useRef } from "react";
import CssBox from "./ui/CssBox";

/**
 * Interactive hero centrepiece: a CSS 3D packaging box that slowly rotates
 * and tilts toward the mouse. Static on touch devices / reduced motion.
 * Lazy-loaded from Hero.
 */
export default function Hero3D() {
  const wrap = useRef(null);
  const box = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce) return;

    let raf;
    let angle = -30;
    let tx = 0, ty = 0, cx = 0, cy = 0;

    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 30;
      ty = (e.clientY / window.innerHeight - 0.5) * -24;
    };
    if (fine) window.addEventListener("mousemove", onMove, { passive: true });

    const tick = () => {
      angle += 0.15;
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      if (box.current) box.current.style.transform = `rotateX(${-18 + cy}deg) rotateY(${angle + cx}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div ref={wrap} className="relative mx-auto flex aspect-square w-full max-w-[22rem] items-center justify-center [perspective:1100px] sm:max-w-[26rem]">
      {/* Glow + ground shadow */}
      <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-brand-300/40 blur-3xl" />
      <div aria-hidden="true" className="absolute bottom-[8%] h-6 w-1/2 rounded-[50%] bg-ink-dark/15 blur-xl" />

      <div className="animate-float">
        <div ref={box} className="[transform-style:preserve-3d]" style={{ transform: "rotateX(-18deg) rotateY(-30deg)" }}>
          <CssBox size={180} variant="teal" className="sm:hidden" />
          <CssBox size={210} variant="teal" className="hidden sm:block" />
        </div>
      </div>

      {/* Orbiting small boxes */}
      <div className="absolute left-[4%] top-[14%] animate-float-slow [perspective:600px]" style={{ animationDelay: "-3s" }}>
        <CssBox size={54} variant="white" style={{ transform: "rotateX(-20deg) rotateY(35deg)" }} />
      </div>
      <div className="absolute bottom-[14%] right-[2%] animate-float [perspective:600px]" style={{ animationDelay: "-1.5s" }}>
        <CssBox size={70} variant="kraft" style={{ transform: "rotateX(-15deg) rotateY(-40deg)" }} />
      </div>
    </div>
  );
}
