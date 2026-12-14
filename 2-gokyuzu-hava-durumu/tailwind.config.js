/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // React Native'de her yazı kalınlığı ayrı bir font dosyasıdır.
      // Bu yüzden kalınlığı fontWeight ile değil, font ailesi adıyla seçiyoruz.
      fontFamily: {
        "outfit-thin": ["Outfit_200ExtraLight"],
        "outfit-light": ["Outfit_300Light"],
        outfit: ["Outfit_400Regular"],
        "outfit-medium": ["Outfit_500Medium"],
        "outfit-semibold": ["Outfit_600SemiBold"],
      },
    },
  },
  plugins: [],
};
