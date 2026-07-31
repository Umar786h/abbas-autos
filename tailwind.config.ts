import type { Config } from "tailwindcss";

const violet = { DEFAULT: "#A44BFF", light: "#C99BFF", dark: "#7A2FD0" };
const sheen =
  "linear-gradient(110deg, #7A2FD0 0%, #C99BFF 45%, #A44BFF 55%, #FF3DCB 100%)";
const glow = "0 0 42px -6px rgba(164,75,255,0.6)";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0C0814",
        graphite: "#12101A",
        steel: "#1A1626",
        smoke: "#2A2440",
        chrome: "#C9C4D8",
        lav: "#EDE6FF",
        magenta: "#FF3DCB",
        violet,
        // aliases kept so existing gold-/ice- classes adopt the neon palette
        gold: violet,
        ice: "#FF3DCB",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-sheen": sheen,
        "violet-sheen": sheen,
        "dark-fade":
          "linear-gradient(180deg, rgba(12,8,20,0) 0%, rgba(12,8,20,0.85) 70%, #0C0814 100%)",
        "grid-neon":
          "linear-gradient(rgba(164,75,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(164,75,255,0.06) 1px, transparent 1px)",
      },
      boxShadow: {
        lux: "0 30px 80px -20px rgba(0,0,0,0.8)",
        "gold-glow": glow,
        "violet-glow": glow,
        "magenta-glow": "0 0 42px -6px rgba(255,61,203,0.55)",
      },
      keyframes: {
        "drive-in": {
          "0%": { transform: "translateX(-120%) scale(0.9)", opacity: "0" },
          "60%": { opacity: "1" },
          "100%": { transform: "translateX(0) scale(1)", opacity: "1" },
        },
        "wheel-spin": { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } },
        sheen: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        "pulse-glow": { "0%,100%": { opacity: "0.35" }, "50%": { opacity: "1" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        scan: { "0%": { transform: "translateY(-120%)" }, "100%": { transform: "translateY(120%)" } },
        "grid-pan": { "0%": { backgroundPosition: "0 0" }, "100%": { backgroundPosition: "48px 48px" } },
      },
      animation: {
        "drive-in": "drive-in 1.6s cubic-bezier(0.16,1,0.3,1) forwards",
        "wheel-spin": "wheel-spin 0.9s linear infinite",
        sheen: "sheen 5s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        scan: "scan 4s ease-in-out infinite",
        "grid-pan": "grid-pan 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
