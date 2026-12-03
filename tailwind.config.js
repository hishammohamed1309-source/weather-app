/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },

      colors: {
        weather: {
          dark: "#0B1120",
          card: "#151E32",
          blue: "#60A5FA",
          purple: "#818CF8",
        },
      },
    },
  },

  plugins: [],
};