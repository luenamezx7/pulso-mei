/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        ink: { 900: "#0A0A0B", 700: "#3A3A40", 500: "#6B6B73", 300: "#B4B4BB" },
        paper: "#F6F6F7",
        royal: { 50: "#EEF1FD", 100: "#DCE3FB", 300: "#9FB1F2", 500: "#3D5BD9", 700: "#2B44A6" },
      },
      fontFamily: {
        sans: ["'Segoe UI'", "system-ui", "-apple-system", "Helvetica", "Arial", "sans-serif"],
      },
      borderRadius: { card: "1rem" },
    },
  },
  plugins: [],
};
