/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "#0B0F1A",
        panel: "#141B2E",
        "panel-light": "#1B2438",
        accent: "#00E5C7",
        correct: "#4ADE80",
        wrong: "#FB7185",
        warn: "#FBBF24",
        border: "#2A3B57",
        "text-main": "#F5F7FA",
        "text-muted": "#8DA0BE",
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        mono: ["Courier New", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.2s ease-in",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
      },
    },
  },
  plugins: [],
};
