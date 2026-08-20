/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        "near-black": "#111111",
        paper: "#FFFFFF",
        "off-white": "#F5F5F3",
        "gray-soft": "#E5E5E5",
        "gray-med": "#737373",
        accent: "#C7B299",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        sans: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
