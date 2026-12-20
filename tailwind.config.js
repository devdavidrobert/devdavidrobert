/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./context/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#effaf6", 100: "#d8f2e9", 200: "#afe4d4", 300: "#88d4c2",
          400: "#55b7a4", 500: "#278d7d", 600: "#196b61", 700: "#185c57",
          800: "#174b48", 900: "#163c3a", 950: "#102824",
        },
      },
      fontFamily: {
        sans: ["system-ui", "sans-serif"],
        serif: ["Georgia", "Times New Roman", "serif"],
        display: ["Georgia", "Times New Roman", "serif"],
      },
    },
  },
  darkMode: "class",
  plugins: [],
};
