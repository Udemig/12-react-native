/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        outfit: ["Outfit_400Regular"],
        "outfit-medium": ["Outfit_500Medium"],
        "outfit-semibold": ["Outfit_600SemiBold"],
        "outfit-bold": ["Outfit_700Bold"],
      },

      colors: {
        // Uygulamanın renk paleti: tek yerden değişir
        ink: "#0E0818",
        panel: "#1A1030",
        brand: "#A855F7",
        hot: "#EC4899",
      },
    },
  },
  plugins: [],
};
