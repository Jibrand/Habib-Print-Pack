import { useState } from "react";
import { ImageOff } from "lucide-react";

/**
 * Image with shimmer skeleton while loading, fade-in on load,
 * graceful fallback on error and lazy loading.
 * Accepts either an image object from images.js via `image` OR direct `src` and `alt`.
 */
export default function SmartImage({
  image,
  src,
  alt,
  className = "",
  imgClassName = "",
  fit = "cover",
  priority = false,
  width,
  height,
}) {
  const [status, setStatus] = useState("loading");

  const imageSrc = image?.src || src;
  const imageAlt = image?.alt ?? alt ?? "Habib Print Pack packaging";
  const objectFit = (image?.fit ?? fit) === "contain" ? "object-contain" : "object-cover";

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {status !== "loaded" && (
        <div aria-hidden="true" className={`absolute inset-0 ${status === "loading" ? "skeleton" : "bg-brand-50"}`} />
      )}

      {status === "error" || !imageSrc ? (
        <div role="img" aria-label={imageAlt} className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-brand-600/60">
          <ImageOff className="h-8 w-8" aria-hidden="true" />
          <span className="text-xs font-medium">Image coming soon</span>
        </div>
      ) : (
        <img
          src={imageSrc}
          alt={imageAlt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`h-full w-full ${objectFit} transition-opacity duration-500 ${status === "loaded" ? "opacity-100" : "opacity-0"} ${imgClassName}`}
        />
      )}
    </div>
  );
}
