/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      colors: {
        ink: "#0f172a",
        ember: "#f97316",
        haze: "#e2e8f0",
        ocean: "#0ea5e9",
        moss: "#22c55e"
      },
      boxShadow: {
        glow: "0 10px 30px rgba(14, 165, 233, 0.2)",
      },
    },
  },
  plugins: [],
};
