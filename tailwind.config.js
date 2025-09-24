/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#FF5116", // Warna utama
        secondary: "#FFAA00", // Warna sekunder
        accent: "#FFB2F0", // Warna aksen
        black: "#1E1F20", // Warna hitam
        white: "#FFFFFF", // Warna putih default
      },
    },
  },
  plugins: [],
  media: {
    md: "@media (min-width: 768px)",
    lg: "@media (min-width: 1024px)",
  },
};
