/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
    "./src/app/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /** Primary — Practo-style trust blue */
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
        /** Healthcare accent — vitality / success */
        accent: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
        },
        surface: {
          DEFAULT: "#f6f8fc",
          muted: "#eef2f7",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 20px -4px rgb(15 23 42 / 0.08), 0 8px 24px -6px rgb(37 99 235 / 0.06)",
        card: "0 1px 2px 0 rgb(15 23 42 / 0.04), 0 4px 16px -4px rgb(15 23 42 / 0.08)",
        nav: "0 1px 0 0 rgb(15 23 42 / 0.06)",
        float: "0 12px 40px -12px rgb(37 99 235 / 0.18), 0 4px 12px -4px rgb(15 23 42 / 0.08)",
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(ellipse 90% 70% at 50% -30%, rgb(219 234 254 / 0.9), transparent 55%), radial-gradient(ellipse 60% 50% at 100% 0%, rgb(209 250 229 / 0.35), transparent 50%), radial-gradient(ellipse 50% 40% at 0% 20%, rgb(219 234 254 / 0.5), transparent 45%)",
        "grid-faint":
          "linear-gradient(to right, rgb(148 163 184 / 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgb(148 163 184 / 0.08) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
    },
  },
  plugins: [],
};
