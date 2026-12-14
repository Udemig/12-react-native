import { formatDayName, formatTemp } from "@/lib/format";
import { DailyItem } from "@/lib/wather";
import { getIconColor, getWeatherInfo } from "@/lib/weather-codes";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";
import GlassCard from "./glass-card";

interface Props {
  days: DailyItem[];
  currentTemperature: number;
}

// Sıcaklığa göre çubuk rengi: soğuk mavi, ılık yeşil, sıcak sarı, çok sıcak turuncu
function tempColor(value: number) {
  if (value <= 0) return "#7CC4FF";
  if (value <= 10) return "#6FE0C8";
  if (value <= 20) return "#C8E86B";
  if (value <= 28) return "#FFD25A";
  return "#FF8A4C";
}

const DailyForecast = ({ days, currentTemperature }: Props) => {
  const weekMin = Math.min(...days.map((day) => day.min));
  const weekMax = Math.max(...days.map((day) => day.max));
  const range = weekMax - weekMin || 1;

  // sıcaklığın çubuktaki yüzde konumu (0 en sol 100 en sağ)
  const toPercent = (value: number) => ((value - weekMin) / range) * 100;

  return (
    <GlassCard title="7 günlük tahmin" icon="calendar-month-outline" className="mb-4">
      {days.map((day, index) => {
        const info = getWeatherInfo(day.weatherCode);
        const left = toPercent(day.min);
        const right = 100 - toPercent(day.max);

        return (
          <View
            key={day.date}
            className={`flex-row items-center py-3 ${index > 0 ? "border-t bordert-white/10" : ""}`}
          >
            <Text className="w-16 font-outfit-medium text-lg text-white">
              {formatDayName(day.date, index)}
            </Text>

            <View className="w-12 items-center">
              <MaterialCommunityIcons name={info.icon} size={24} color={getIconColor(info.icon)} />
              {day.precipitationChance >= 20 && (
                <Text className="font-outfit-medium text-[11px] text-sky-200">
                  %{day.precipitationChance}
                </Text>
              )}
            </View>

            <Text className="w-11 text-right font-outfit text-lg text-white/60">
              {formatTemp(day.min)}
            </Text>

            {/* Sıcaklık Çubuğu */}
            <View className="mx-3 h-1.5 flex-1 rounded-full bg-white/15 ">
              <LinearGradient
                colors={[tempColor(day.min), tempColor(day.max)]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: `${left}%`,
                  right: `${right}%`,
                  borderRadius: 999,
                }}
              />
              {/* Bugünün satırında şu anki sıcaklığı göster */}
              {/* {index === 0 && (
                <View
                  className="absolute -top-[3px] size-3 rounded-full border-2 border-white bg-red-600"
                  style={{ left: `${toPercent(currentTemperature)}%`, marginLeft: -6 }}
                />
              )} */}
            </View>

            <Text className="w-11  font-outfit-medium text-lg text-white">
              {formatTemp(day.max)}
            </Text>
          </View>
        );
      })}
    </GlassCard>
  );
};

export default DailyForecast;
