// Open-Meteo, hava durumunu WMO (Dünya Meteoroloji Örgütü) kodlarıyla verir.
// Örnek: 0 = açık, 61 = hafif yağmur, 95 = gök gürültülü fırtına.
// Bu dosya her kodu Türkçe bir metne, bir ikona ve bir arka plan temasına çevirir.

import type { MaterialCommunityIcons } from "@expo/vector-icons";
import type { ComponentProps } from "react";

export type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

// Uygulamadaki altı görsel tema. Arka plan rengi buna göre değişir.
export type WeatherTheme = "clear" | "cloudy" | "fog" | "rain" | "snow" | "storm";

type WeatherInfo = {
  label: string;
  theme: WeatherTheme;
  dayIcon: IconName;
  nightIcon: IconName;
};

const WEATHER_CODES: Record<number, WeatherInfo> = {
  0: { label: "Açık", theme: "clear", dayIcon: "weather-sunny", nightIcon: "weather-night" },
  1: {
    label: "Çoğunlukla açık",
    theme: "clear",
    dayIcon: "weather-partly-cloudy",
    nightIcon: "weather-night-partly-cloudy",
  },
  2: {
    label: "Parçalı bulutlu",
    theme: "cloudy",
    dayIcon: "weather-partly-cloudy",
    nightIcon: "weather-night-partly-cloudy",
  },
  3: { label: "Kapalı", theme: "cloudy", dayIcon: "weather-cloudy", nightIcon: "weather-cloudy" },
  45: { label: "Sisli", theme: "fog", dayIcon: "weather-fog", nightIcon: "weather-fog" },
  48: { label: "Kırağılı sis", theme: "fog", dayIcon: "weather-fog", nightIcon: "weather-fog" },
  51: {
    label: "Hafif çisenti",
    theme: "rain",
    dayIcon: "weather-rainy",
    nightIcon: "weather-rainy",
  },
  53: { label: "Çisenti", theme: "rain", dayIcon: "weather-rainy", nightIcon: "weather-rainy" },
  55: {
    label: "Yoğun çisenti",
    theme: "rain",
    dayIcon: "weather-rainy",
    nightIcon: "weather-rainy",
  },
  56: {
    label: "Dondurucu çisenti",
    theme: "rain",
    dayIcon: "weather-snowy-rainy",
    nightIcon: "weather-snowy-rainy",
  },
  57: {
    label: "Yoğun dondurucu çisenti",
    theme: "rain",
    dayIcon: "weather-snowy-rainy",
    nightIcon: "weather-snowy-rainy",
  },
  61: {
    label: "Hafif yağmur",
    theme: "rain",
    dayIcon: "weather-rainy",
    nightIcon: "weather-rainy",
  },
  63: { label: "Yağmurlu", theme: "rain", dayIcon: "weather-rainy", nightIcon: "weather-rainy" },
  65: {
    label: "Şiddetli yağmur",
    theme: "rain",
    dayIcon: "weather-pouring",
    nightIcon: "weather-pouring",
  },
  66: {
    label: "Dondurucu yağmur",
    theme: "rain",
    dayIcon: "weather-snowy-rainy",
    nightIcon: "weather-snowy-rainy",
  },
  67: {
    label: "Şiddetli dondurucu yağmur",
    theme: "rain",
    dayIcon: "weather-snowy-rainy",
    nightIcon: "weather-snowy-rainy",
  },
  71: { label: "Hafif kar", theme: "snow", dayIcon: "weather-snowy", nightIcon: "weather-snowy" },
  73: { label: "Karlı", theme: "snow", dayIcon: "weather-snowy", nightIcon: "weather-snowy" },
  75: {
    label: "Yoğun kar",
    theme: "snow",
    dayIcon: "weather-snowy-heavy",
    nightIcon: "weather-snowy-heavy",
  },
  77: {
    label: "Kar taneleri",
    theme: "snow",
    dayIcon: "weather-snowy",
    nightIcon: "weather-snowy",
  },
  80: {
    label: "Hafif sağanak",
    theme: "rain",
    dayIcon: "weather-rainy",
    nightIcon: "weather-rainy",
  },
  81: { label: "Sağanak", theme: "rain", dayIcon: "weather-pouring", nightIcon: "weather-pouring" },
  82: {
    label: "Şiddetli sağanak",
    theme: "rain",
    dayIcon: "weather-pouring",
    nightIcon: "weather-pouring",
  },
  85: {
    label: "Kar sağanağı",
    theme: "snow",
    dayIcon: "weather-snowy",
    nightIcon: "weather-snowy",
  },
  86: {
    label: "Yoğun kar sağanağı",
    theme: "snow",
    dayIcon: "weather-snowy-heavy",
    nightIcon: "weather-snowy-heavy",
  },
  95: {
    label: "Gök gürültülü fırtına",
    theme: "storm",
    dayIcon: "weather-lightning",
    nightIcon: "weather-lightning",
  },
  96: {
    label: "Dolulu fırtına",
    theme: "storm",
    dayIcon: "weather-hail",
    nightIcon: "weather-hail",
  },
  99: {
    label: "Şiddetli dolulu fırtına",
    theme: "storm",
    dayIcon: "weather-hail",
    nightIcon: "weather-hail",
  },
};

// Bilinmeyen bir kod gelirse uygulama çökmesin diye yedek değer
const FALLBACK: WeatherInfo = {
  label: "Bilinmiyor",
  theme: "cloudy",
  dayIcon: "weather-cloudy",
  nightIcon: "weather-cloudy",
};

export function getWeatherInfo(code: number, isDay = true) {
  const info = WEATHER_CODES[code] ?? FALLBACK;
  return {
    label: info.label,
    theme: info.theme,
    icon: isDay ? info.dayIcon : info.nightIcon,
  };
}

// Her tema için gündüz ve gece degrade renkleri (yukarıdan aşağıya)
export const THEME_GRADIENTS: Record<WeatherTheme, { day: string[]; night: string[] }> = {
  clear: { day: ["#1D5FD1", "#3A86EE", "#69A9F0"], night: ["#0A0F2C", "#1A2358", "#2D3B80"] },
  cloudy: { day: ["#3E5673", "#5F7894", "#8296AE"], night: ["#111A2B", "#1F2D45", "#33476A"] },
  fog: { day: ["#5B6B78", "#7A8994", "#9AA7B0"], night: ["#161B21", "#262E36", "#3A444D"] },
  rain: { day: ["#24364F", "#3A5675", "#5A7896"], night: ["#0B121D", "#172335", "#26384F"] },
  snow: { day: ["#5A7BA3", "#7F9DC2", "#A9BFDA"], night: ["#18213A", "#2A3A5A", "#43577E"] },
  storm: { day: ["#1F2230", "#363B52", "#4F5672"], night: ["#08090F", "#151826", "#252A40"] },
};

// İkonların rengi: güneş sarı, ay açık mavi, diğerleri beyaz
export function getIconColor(icon: IconName) {
  if (icon === "weather-sunny" || icon === "weather-partly-cloudy") return "#FFD25A";
  if (icon === "weather-night" || icon === "weather-night-partly-cloudy") return "#DCE6FF";
  if (icon === "weather-lightning" || icon === "weather-hail") return "#FFE08A";
  return "#FFFFFF";
}
