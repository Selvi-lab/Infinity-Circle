/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        sans: ["Arial", "Helvetica", "sans-serif"]
      },
      colors: {
        ink: "#08090d",
        gold: "#d7b56d",
        cream: "#f3eadb"
      },
      boxShadow: {
        glow: "0 0 55px rgba(215,181,109,.13)"
      }
    }
  },
  plugins: []
};
