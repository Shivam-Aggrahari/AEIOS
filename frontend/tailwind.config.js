/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#020617",
        foreground: "#f8fafc",
        card: "#0f172a",
        border: "#1e293b",
        primary: "#3b82f6",
      },
      boxShadow: {
        glow: "0 0 20px rgba(59,130,246,0.35)",
      },
    },
  },
  plugins: [],
}