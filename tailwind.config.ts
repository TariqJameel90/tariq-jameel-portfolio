import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        accent2: "rgb(var(--accent2) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        onaccent: "rgb(var(--on-accent) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      maxWidth: { site: "1200px" },
      boxShadow: {
        glow: "0 24px 60px -28px rgb(var(--gold) / 0.55)",
        card: "0 18px 40px -28px rgb(87 64 28 / 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
