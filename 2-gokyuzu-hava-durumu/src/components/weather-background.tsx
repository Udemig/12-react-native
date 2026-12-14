import { THEME_GRADIENTS, WeatherTheme } from "@/lib/weather-codes";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from "react-native";

type Props = {
  theme: WeatherTheme;
  isDay: boolean;
};

const WeatherBackground = ({ theme, isDay }: Props) => {
  const colors = THEME_GRADIENTS[theme][isDay ? "day" : "night"];

  return (
    <LinearGradient
      // LinearGradient en az iki renk ister; TypeScript'e bunu söylüyoruz
      colors={colors as [string, string, ...string[]]}
      style={StyleSheet.absoluteFill}
    />
  );
};

export default WeatherBackground;
