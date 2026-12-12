import { formatHour, formatTemp } from "@/lib/format";
import { HourlyItem } from "@/lib/wather";
import { getIconColor, getWeatherInfo } from "@/lib/weather-codes";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ScrollView, Text, View } from "react-native";
import GlassCard from "./glass-card";

interface Props {
  hours: HourlyItem[];
}

const HourlyForecast = ({ hours }: Props) => {
  return (
    <GlassCard title="Saatlik tahmin" icon="clock-outline" className="mb-4">
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {hours.map((hour, index) => {
          const isNow = index === 0;
          const info = getWeatherInfo(hour.weatherCode, hour.isDay);

          return (
            <View
              key={index}
              className={`mr-1 w-16 items-center gap-2 rounded-2xl py-3 ${isNow ? "bg-white/20" : ""}`}
            >
              <Text className="font-outfit-medium text-sm text-white/80">
                {isNow ? "Şimdi" : formatHour(hour.time)}
              </Text>
              <MaterialCommunityIcons name={info.icon} size={28} color={getIconColor(info.icon)} />
              <Text className="h-4 font-outfit-medium text-xs text-sky-200">
                {`%${hour.precipitationChance}`}
              </Text>
              <Text className="font-outfit-medium text-lg text-white">
                {formatTemp(hour.temperature)}
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </GlassCard>
  );
};

export default HourlyForecast;
