import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          0: "#0A0A0A",
          1: "#111111",
          2: "#171717",
          3: "#1F1F1F",
        },
        mist: "#BDBDBD",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Editorial display scale
        "display-xs": ["clamp(2.25rem, 4vw, 3rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-sm": ["clamp(3rem, 6vw, 4.5rem)", { lineHeight: "1.0", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(3.75rem, 8vw, 6.5rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(4.5rem, 11vw, 9rem)", { lineHeight: "0.92", letterSpacing: "-0.035em" }],
        "display-xl": ["clamp(5rem, 14vw, 12rem)", { lineHeight: "0.88", letterSpacing: "-0.04em" }],
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.65, 0, 0.35, 1)",
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
        sharp: "cubic-bezier(0.83, 0, 0.17, 1)",
      },
      animation: {
        "marquee-x": "marquee-x 40s linear infinite",
        "shimmer": "shimmer 2.4s ease-in-out infinite",
        "float-slow": "float-slow 8s ease-in-out infinite",
      },
      keyframes: {
        "marquee-x": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
