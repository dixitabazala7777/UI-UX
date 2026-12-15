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
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        "surface-muted": "rgb(var(--color-surface-muted) / <alpha-value>)",
        "surface-frame": "rgb(var(--color-surface-frame) / <alpha-value>)",
        border: "rgb(var(--color-border) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        "ink-muted": "rgb(var(--color-ink-muted) / <alpha-value>)",
        "ink-faint": "rgb(var(--color-ink-faint) / <alpha-value>)",
        primary: {
          DEFAULT: "rgb(var(--color-primary) / <alpha-value>)",
          deep: "rgb(var(--color-primary-deep) / <alpha-value>)",
          soft: "rgb(var(--color-primary-soft) / <alpha-value>)",
        },
        accent: {
          purple: "rgb(var(--color-accent-purple) / <alpha-value>)",
          orange: "rgb(var(--color-accent-orange) / <alpha-value>)",
        },
        pastel: {
          rose: "rgb(var(--color-pastel-rose) / <alpha-value>)",
          sky: "rgb(var(--color-pastel-sky) / <alpha-value>)",
          lavender: "rgb(var(--color-pastel-lavender) / <alpha-value>)",
          mint: "rgb(var(--color-pastel-mint) / <alpha-value>)",
          sand: "rgb(var(--color-pastel-sand) / <alpha-value>)",
        },
        heatmap: {
          0: "rgb(var(--color-heatmap-0) / <alpha-value>)",
          1: "rgb(var(--color-heatmap-1) / <alpha-value>)",
          2: "rgb(var(--color-heatmap-2) / <alpha-value>)",
          3: "rgb(var(--color-heatmap-3) / <alpha-value>)",
          4: "rgb(var(--color-heatmap-4) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        label: ["11px", { lineHeight: "1.4", letterSpacing: "0.08em" }],
        xs: ["12px", { lineHeight: "1.45" }],
        sm: ["14px", { lineHeight: "1.5" }],
        base: ["16px", { lineHeight: "1.5" }],
        lg: ["20px", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        xl: ["24px", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
      },
      borderRadius: {
        chip: "var(--radius-chip)",
        card: "var(--radius-card)",
        panel: "var(--radius-panel)",
        frame: "var(--radius-frame)",
      },
      boxShadow: {
        subtle: "var(--shadow-subtle)",
      },
      transitionDuration: {
        fast: "150ms",
      },
    },
  },
  plugins: [],
};

export default config;
