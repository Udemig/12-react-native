/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Font Ailesi
      fontFamily: {
        sg: ["SpaceGrotesk_400Regular"],
        "sg-medium": ["SpaceGrotesk_500Medium"],
        "sg-semibold": ["SpaceGrotesk_600SemiBold"],
        "sg-bold": ["SpaceGrotesk_700Bold"],
      },

      // Uygulamanın renk paleti:
      colors: {
        ink: "#09090B", // arka plan
        panel: "#151518", // kartlar
        volt: "#D4FF3F", // vurgu rengi (seçili koltuk, düğmeler)
        vip: "#FFB547", // VIP koltuk
        k1: "#A594FF", // 1. kategori
        k2: "#4FD1FF", // 2. kategori
      },
    },
  },
  plugins: [],
};
