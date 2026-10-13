/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand palette (from the HPP brochure)
        brand: {
          50: "#F4FBFB",
          100: "#E8F7F7",
          200: "#C6EDED",
          300: "#8FDCDC",
          400: "#4BC6C6",
          500: "#17B1B1", // primary teal
          600: "#0F8A8A", // dark teal
          700: "#006767", // deep teal
          800: "#044F4F",
          900: "#063A3A",
        },
        ink: {
          DEFAULT: "#1F2937", // body text charcoal
          soft: "#4B5563",
          muted: "#6B7280",
          dark: "#0B1215", // dark accents
        },
        accent: {
          DEFAULT: "#F97316", // warm orange, CTA highlights only
          hover: "#EA580C",
          soft: "#FFF1E6",
        },
      },
      fontFamily: {
        display: ['"Sora"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid headings
        "fluid-hero": ["clamp(2.25rem, 1.4rem + 4vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "fluid-h2": ["clamp(1.875rem, 1.3rem + 2.4vw, 3.25rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "fluid-h3": ["clamp(1.25rem, 1.05rem + 0.8vw, 1.625rem)", { lineHeight: "1.25" }],
      },
      maxWidth: {
        container: "80rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,138,138,0.04), 0 4px 12px rgba(15,138,138,0.06), 0 16px 40px -12px rgba(15,23,42,0.10)",
        lift: "0 2px 4px rgba(15,138,138,0.06), 0 12px 24px rgba(15,138,138,0.10), 0 32px 64px -16px rgba(15,23,42,0.18)",
        glow: "0 0 0 1px rgba(23,177,177,0.25), 0 10px 40px -8px rgba(23,177,177,0.45)",
        cta: "0 8px 24px -6px rgba(249,115,22,0.55)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #17B1B1 0%, #0F8A8A 55%, #006767 100%)",
        "aqua-fade": "linear-gradient(180deg, #FFFFFF 0%, #F4FBFB 50%, #E8F7F7 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(var(--r, 0deg))" },
          "50%": { transform: "translateY(-18px) rotate(var(--r, 0deg))" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-40px) scale(1.08)" },
          "66%": { transform: "translate(-20px,20px) scale(0.95)" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        blob: "blob 18s ease-in-out infinite",
        shimmer: "shimmer 1.8s linear infinite",
      },
    },
  },
  plugins: [],
};