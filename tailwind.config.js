/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: { gold: "#C9A74A" },
      fontFamily: { serif: ["Playfair Display","serif"], sans: ["Inter","ui-sans-serif","system-ui"] }
    }
  },
  plugins: [],
};
