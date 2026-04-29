/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: "#0a0a0f",
        surface: "#111827",
        "surface-strong": "#1f2937",
        border: "#243043",
        text: "#f9fafb",
        muted: "#9ca3af",
        accent: "#3b82f6",
      },
      fontFamily: {
        display: ["DM Serif Display", "Georgia", "serif"],
        body: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
