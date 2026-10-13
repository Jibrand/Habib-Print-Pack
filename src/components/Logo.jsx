import { images } from "../data/images";
import { site } from "../data/site";

/**
 * Brand logo. The supplied PNG includes partial text at the bottom,
 * so the container crops to the "HPPL / Group of Companies" lockup.
 * TODO: replace with a vector (SVG) logo from the client when available.
 */
export default function Logo({ className = "h-11", href = "#home" }) {
  return (
    <a href={href} className="inline-flex items-center gap-3 rounded-lg" aria-label={`${site.name}, back to top`}>
      <span className={`block aspect-[567/205] overflow-hidden ${className}`}>
        <img
          src={images.logo.main.src}
          alt={images.logo.main.alt}
          width="567"
          height="240"
          className="h-auto w-full object-cover object-top"
        />
      </span>
    </a>
  );
}
