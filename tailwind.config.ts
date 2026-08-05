import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Core Brand Colors
          forest:    "#1B4332",
          forestLight: "#2D6A4F",
          dark:      "#0F291E",
          deep:      "#0B1E16",
          // Gold System
          gold:      "#D4A017",
          goldLight: "#F3C649",
          goldDim:   "#A07810",
          goldSheen: "#FFD966",
          // Emerald Accent
          mint:      "#52B788",
          mintDark:  "#3A9B6E",
          mintLight: "#74C69D",
          // Neutral System
          ivory:     "#FAF7F0",
          cream:     "#F4EFE6",
          charcoal:  "#101010",
          border:    "#E2DACB",
          // Glass System
          glass:     "rgba(255,255,255,0.06)",
          glassStrong: "rgba(255,255,255,0.12)",
          glassDark: "rgba(0,0,0,0.55)",
          glassDarkStrong: "rgba(0,0,0,0.75)",
        },
      },
      fontFamily: {
        heading: ["Manrope", "sans-serif"],
        body:    ["Inter", "sans-serif"],
        label:   ["DM Sans", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
        "display-xl": ["clamp(3rem,8vw,6rem)", { lineHeight: "1.0", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.5rem,6vw,4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(2rem,4vw,3rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      borderRadius: {
        "2xl":  "1rem",
        "3xl":  "1.5rem",
        "4xl":  "2rem",
        "5xl":  "2.5rem",
      },
      boxShadow: {
        // Luxury shadows
        "luxury":        "0 20px 60px rgba(0,0,0,0.25), 0 4px 16px rgba(0,0,0,0.12)",
        "luxury-hover":  "0 32px 80px rgba(0,0,0,0.35), 0 8px 24px rgba(0,0,0,0.18)",
        "luxury-sm":     "0 8px 24px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.1)",
        // Glass effects
        "glass":         "0 8px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.1)",
        "glass-hover":   "0 16px 48px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.15)",
        "glass-card":    "0 4px 24px rgba(0,0,0,0.15), 0 1px 4px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.08)",
        "glass-inset":   "inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.1)",
        // Gold glow effects
        "gold-glow":     "0 0 20px rgba(212,160,23,0.4), 0 4px 20px rgba(212,160,23,0.2)",
        "gold-glow-sm":  "0 0 12px rgba(212,160,23,0.3), 0 2px 12px rgba(212,160,23,0.15)",
        "gold-glow-lg":  "0 0 40px rgba(212,160,23,0.5), 0 8px 40px rgba(212,160,23,0.25)",
        "gold-rim":      "0 0 0 1px rgba(212,160,23,0.4), 0 0 20px rgba(212,160,23,0.15)",
        // Emerald glow
        "emerald-glow":  "0 0 20px rgba(82,183,136,0.3), 0 4px 16px rgba(82,183,136,0.15)",
        // Elevation system
        "elevation-1":   "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)",
        "elevation-2":   "0 4px 16px rgba(0,0,0,0.15), 0 2px 6px rgba(0,0,0,0.1)",
        "elevation-3":   "0 12px 40px rgba(0,0,0,0.2), 0 4px 12px rgba(0,0,0,0.12)",
        "elevation-4":   "0 24px 64px rgba(0,0,0,0.28), 0 8px 24px rgba(0,0,0,0.15)",
        // Nav
        "nav-glass":     "0 4px 24px rgba(0,0,0,0.3), inset 0 -1px 0 rgba(255,255,255,0.06)",
      },
      backgroundImage: {
        // Gold gradients
        "gold-gradient":      "linear-gradient(135deg, #D4A017 0%, #F3C649 50%, #B8860B 100%)",
        "gold-shine":         "linear-gradient(135deg, #A07810 0%, #D4A017 30%, #FFD966 60%, #D4A017 80%, #A07810 100%)",
        "gold-radial":        "radial-gradient(ellipse at center, #F3C649 0%, #D4A017 50%, #A07810 100%)",
        // Forest gradients
        "forest-gradient":    "linear-gradient(135deg, #0F291E 0%, #1B4332 50%, #2D6A4F 100%)",
        "forest-radial":      "radial-gradient(ellipse at top, #2D6A4F 0%, #1B4332 40%, #0B1E16 100%)",
        // Glass gradients
        "glass-gradient":     "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)",
        "glass-dark":         "linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 100%)",
        "glass-card-shine":   "linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 50%, rgba(0,0,0,0.1) 100%)",
        // Hero
        "hero-vignette":      "radial-gradient(ellipse at center bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)",
      },
      animation: {
        // Existing
        "float":         "float 6s ease-in-out infinite",
        "pulse-slow":    "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
        // New premium animations
        "shimmer-slide": "shimmerSlide 2.5s linear infinite",
        "border-glow":   "borderGlow 3s ease-in-out infinite alternate",
        "gold-pulse":    "goldPulse 2s ease-in-out infinite",
        "float-subtle":  "floatSubtle 4s ease-in-out infinite",
        "fade-in-up":    "fadeInUp 0.6s ease-out forwards",
        "fade-in":       "fadeIn 0.4s ease-out forwards",
        "scale-in":      "scaleIn 0.3s ease-out forwards",
        "slide-in-left": "slideInLeft 0.4s ease-out forwards",
        "slide-down":    "slideDown 0.3s ease-out forwards",
        "glow-ring":     "glowRing 2s ease-in-out infinite",
        "ripple":        "ripple 0.6s linear",
        "text-shimmer":  "textShimmer 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%":     { transform: "translateY(-10px)" },
        },
        floatSubtle: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%":     { transform: "translateY(-5px)" },
        },
        shimmerSlide: {
          "0%":   { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(200%)" },
        },
        borderGlow: {
          "0%":   { boxShadow: "0 0 10px rgba(212,160,23,0.2), inset 0 0 10px rgba(212,160,23,0.05)" },
          "100%": { boxShadow: "0 0 25px rgba(212,160,23,0.5), inset 0 0 20px rgba(212,160,23,0.1)" },
        },
        goldPulse: {
          "0%,100%": { opacity: "1", textShadow: "0 0 20px rgba(212,160,23,0.5)" },
          "50%":     { opacity: "0.8", textShadow: "0 0 40px rgba(212,160,23,0.8)" },
        },
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%":   { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        slideInLeft: {
          "0%":   { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideDown: {
          "0%":   { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowRing: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(212,160,23,0)" },
          "50%":     { boxShadow: "0 0 0 4px rgba(212,160,23,0.25)" },
        },
        ripple: {
          "0%":   { transform: "scale(0)", opacity: "0.6" },
          "100%": { transform: "scale(4)", opacity: "0" },
        },
        textShimmer: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%":     { backgroundPosition: "100% 50%" },
        },
      },
      transitionTimingFunction: {
        "spring":       "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "smooth":       "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        "ease-out-expo":"cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
      },
      backdropBlur: {
        xs: "4px",
        "4xl": "64px",
      },
    },
  },
  plugins: [],
};
export default config;
