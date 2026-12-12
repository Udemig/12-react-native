import { formatHour, formatTemp } from "@/lib/format";
import { Weather } from "@/lib/wather";
import { IconName } from "@/lib/weather-codes";
import { Text, View } from "react-native";
import GlassCard from "./glass-card";

function uvLabel(uv: number) {
  if (uv < 3) return "Düşük";
  if (uv < 6) return "Orta";
  if (uv < 8) return "Yüksek";
  return "Çok yüksek";
}

function humidityLabel(humidity: number) {
  if (humidity < 30) return "Hava kuru";
  if (humidity < 60) return "Rahat bir seviye";
  return "Hava nemli";
}

interface Props {
  icon: IconName;
  title: string;
  value: string;
  caption: string;
}

const DetailTile = ({ icon, title, value, caption }: Props) => {
  return (
    <GlassCard title={title} icon={icon} className="mb-3 basis-[48%]">
      <Text className="font-outfit-light text-4xl text-white">{value}</Text>
      <Text className="mt-2 font-outfit text-sm text-white/70">{caption}</Text>
    </GlassCard>
  );
};

const WeatherDetails = ({ weather }: { weather: Weather }) => {
  const { current, today } = weather;
  const feelsDiff = Math.round(current.feelsLike - current.temperature);

  return (
    <View className="flex-row flex-wrap justify-between">
      <DetailTile
        icon="thermometer"
        title="Hissedilen"
        value={formatTemp(current.feelsLike)}
        caption={
          feelsDiff === 0
            ? "Gerçek sıcaklıkla aynı"
            : feelsDiff < 0
              ? `${Math.abs(feelsDiff)}° daha soğuk hissettiryor`
              : `${Math.abs(feelsDiff)}° daha sıcak hissettiryor`
        }
      />

      <DetailTile
        icon="water-percent"
        title="Nem"
        value={`%${current.humidity}`}
        caption={humidityLabel(current.humidity)}
      />

      <DetailTile
        icon="weather-windy"
        title="Rüzgar"
        value={`%${Math.round(current.windSpeed)}`}
        caption={"km/sa hızında"}
      />

      <DetailTile
        icon="white-balance-sunny"
        title="UV endeksi"
        value={`%${Math.round(today.uvIndex)}`}
        caption={uvLabel(today.uvIndex)}
      />

      <DetailTile
        icon="weather-sunset-up"
        title="Gün doğumu"
        value={formatHour(today.sunrise)}
        caption={`Gün batımı ${formatHour(today.sunset)}`}
      />

      <DetailTile
        icon="gauge"
        title="Basınç"
        value={`${Math.round(current.pressure)}`}
        caption="hPa"
      />
    </View>
  );
};

export default WeatherDetails;
