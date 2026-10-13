import { useState } from "react";
import { ImageOff } from "lucide-react";
import { unsplashSrcSet } from "../../data/images";

/**
 * Image with shimmer skeleton while loading, fade-in on load,
 * graceful fallback on error, lazy loading and responsive srcSet.
 * Accepts either an image object from images.js via `image` OR direct `src` and `alt`.
 */
export default function SmartImage({
  image,
  src,
  alt,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className = "",
  imgClassName = "",
  priority = false,
  width,
  height,
}) {
  const [status, setStatus] = useState("loading");

  const imageSrc = image?.src || src;
  const imageAlt = image?.alt || alt || "Habib Print Pack packaging";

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
          srcSet={unsplashSrcSet(imageSrc)}
          sizes={sizes}
          alt={imageAlt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`h-full w-full object-cover transition-opacity duration-500 ${status === "loaded" ? "opacity-100" : "opacity-0"} ${imgClassName}`}
        />
      )}
    </div>
  );
}
