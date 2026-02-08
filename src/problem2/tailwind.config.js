/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0b",
        card: "#18181b",
        primary: "#3b82f6",
        secondary: "#a855f7",
        accent: "#2dd4bf",
      },
    },
  },
  plugins: [],
};
