import { Weather } from "@/lib/wather";
import { getWeatherInfo } from "@/lib/weather-codes";
import { Text, View } from "react-native";

interface Props {
  weather: Weather;
}

const CurrentWeather = ({ weather }: Props) => {
  const { current, daily } = weather;
  const info = getWeatherInfo(current.weatherCode, current.isDay);

  // not: custom değerler çalışmıyor tailwind

  return (
    <View className="mb-8 mt-6">
      <View className="flex-row items-end justify-between">
        <Text className="font-outfit-thin text-4xl leading-[136px] tracking-tighter text-white">
          {current.temperature} derece
        </Text>
      </View>
    </View>
  );
};

export default CurrentWeather;
