import CurrentWeather from "@/components/current-weather";
import DailyForecast from "@/components/daily-forecast";
import HourlyForecast from "@/components/hourly-forecast";
import WeatherBackground from "@/components/weather-background";
import WeatherDetails from "@/components/weather-details";
import { DEFAULT_CITY } from "@/data/cities";
import { useWeather } from "@/hooks/use-weather";
import { getWeatherInfo } from "@/lib/weather-codes";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();

  // Şehir seçme ekranı buraya parametre olarak şehir gönderir.
  // Parametre yoksa varsayılan şehir (İstanbul) gösterilir.
  const params = useLocalSearchParams<{ name?: string; latitude?: string; longitude?: string }>();
  const city = {
    name: params.name ?? DEFAULT_CITY.name,
    latitude: params.latitude ? Number(params.latitude) : DEFAULT_CITY.latitude,
    longitude: params.longitude ? Number(params.longitude) : DEFAULT_CITY.longitude,
  };

  // api isteğini at
  const { weather, loading, error, refreshing, refresh } = useWeather(
    city.latitude,
    city.longitude,
  );

  // Arka plan teması: veri gelene kadar saate göre açık gündüz/gece
  const hour = new Date().getHours();
  const info = weather
    ? getWeatherInfo(weather.current.weatherCode, weather.current.isDay)
    : { theme: "clear" as const };
  const isDay = weather ? weather.current.isDay : hour >= 7 && hour < 18;

  // şehir seçme sayfasına yönlendir
  function openCities() {
    router.push({ pathname: "/cities", params: { current: city.name } });
  }

  return (
    <View className="flex-1">
      <WeatherBackground theme={info.theme} isDay={isDay} />

      <ScrollView
        contentContainerClassName="px-5"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor="#fff" />
        }
      >
        <SafeAreaView>
          {/* Üst bilgi: şehir adı tarih */}
          <View className="flex-row items-center justify-between">
            <Pressable className="active:opacity-60">
              <View className="flex-row items-center gap-1.5">
                <MaterialCommunityIcons name="map-marker" size={20} color="#fff" />
                <Text className="font-outfit-semibold text-2xl text-white">{city.name}</Text>
                <MaterialCommunityIcons
                  name="chevron-down"
                  size={22}
                  color="rgba(255,255,255,0.7)"
                />
              </View>
            </Pressable>

            <Pressable
              className="h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 active:bg-white/15"
              onPress={openCities}
            >
              <MaterialCommunityIcons name="magnify" size={22} color="#fff" />
            </Pressable>
          </View>

          {/* Yüklenme anı */}
          {loading && (
            <View className="mt-48 items-center gap-3">
              <ActivityIndicator color="#fff" size="large" />
              <Text className="font-outfit text-base text-white/80">Hava durumu yükleniyor</Text>
            </View>
          )}

          {/* Hata anı */}
          {!loading && error && (
            <View className="mt-40 items-center gap-4">
              <MaterialCommunityIcons name="cloud-off-outline" size={56} color="#fff" />

              <Text className="text-center font-outfit text-lg text-white">{error}</Text>

              <Pressable
                onPress={refresh}
                className="rounded-full bg-white px-6 py-3 active:opacity-80"
              >
                <Text className="font-outfit-semibold text-bas text-slate-900">Tekrar dene</Text>
              </Pressable>
            </View>
          )}

          {/* Veri geldiyse */}
          {!loading && weather && (
            <>
              <Animated.View entering={FadeInDown.duration(500)}>
                <CurrentWeather weather={weather} />
              </Animated.View>

              <Animated.View entering={FadeInDown.delay(100).duration(500)}>
                <HourlyForecast hours={weather.hourly} />
              </Animated.View>

              <Animated.View entering={FadeInDown.delay(200).duration(500)}>
                <DailyForecast
                  days={weather.daily}
                  currentTemperature={weather.current.temperature}
                />
              </Animated.View>

              <Animated.View entering={FadeInDown.delay(300).duration(500)}>
                <WeatherDetails weather={weather} />
              </Animated.View>

              <Text className="mt-4 text-center font-outfit text-xs text-white/50">
                {"Veriler Open-Meteo'dan alınmıştır"}
              </Text>
            </>
          )}
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}
