import { CITIES, City } from "@/data/cities";
import { getCurrentCity } from "@/lib/location";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Aramada "istanbul", "Istanbul" ve "İstanbul" aynı sonucu versin diye
// Türkçe karakterleri sadeleştiriyoruz: İ→i, ı→i, ş→s, ğ→g, ü→u, ö→o, ç→c
function normalize(text: string) {
  return text
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/â/g, "a")
    .trim();
}

const Cities = () => {
  const router = useRouter();
  const { current } = useLocalSearchParams<{ current?: string }>();
  const [query, setQuery] = useState("");
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const filtred = CITIES.filter((city) => normalize(city.name).includes(normalize(query)));

  // seçilen şehir ana ekrana paramtre olarak gönderip bu ekranı kapat
  function selectCity(city: City) {
    router.dismissTo({
      pathname: "/",
      params: {
        name: city.name,
        latitude: String(city.latitude),
        longitude: String(city.longitude),
      },
    });
  }

  // kullanıcnın lokasyonunu bulan fonksiyon
  async function locateMe() {
    setLocating(true);
    setLocationError(null);

    try {
      const city = await getCurrentCity();
      selectCity(city);
    } catch (error) {
      setLocationError("Konum alanmadı. Konum izinini kontrol et.");
    } finally {
      setLocating(false);
    }
  }

  return (
    <View className="flex-1 bg-[#0E1626]">
      <SafeAreaView>
        {/* Başlık */}
        <View className="flex-row items-center justify-between px-5">
          <Text className="font-outfit-semibold text-3xl text-white">Şehir seç</Text>

          <Pressable
            onPress={() => router.back()}
            className="h-10 w-10 items-center justify-center rounded-full bg-white/10 active:bg-white/20"
          >
            <MaterialCommunityIcons name="close" size={22} color="#fff" />
          </Pressable>
        </View>

        {/* Arama Kutusu */}
        <View className="mx-5 mt-5 flex-row items-center gap-2 rounded-2xl border border-white/10 px-4">
          <MaterialCommunityIcons name="magnify" size={20} color={"rgba(255,255,255,0.6)"} />
          <TextInput
            placeholder="İl ara"
            placeholderTextColor="rgba(255,255,255,0.45)"
            autoCorrect={false}
            className="flex-1 py-3.5 font-outfit text-lg text-white"
            value={query}
            onChangeText={setQuery}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery("")} hitSlop={10}>
              <MaterialCommunityIcons
                name="close-circle"
                size={18}
                color={"rgba(255,255,255,0.6)"}
              />
            </Pressable>
          )}
        </View>

        {/* Konumunu Kullan */}
        <Pressable
          className="mx-5 mt-3 flex-row items-center gap-3 rounded-2xl bg-sky-500/20 px-4 py-3.5 active:bg-sky-500/30"
          onPress={locateMe}
          disabled={locating}
        >
          {locating ? (
            <ActivityIndicator color="#7DD3FC" />
          ) : (
            <MaterialCommunityIcons name="crosshairs-gps" size={20} color={"#7DD3FC"} />
          )}
          <Text className="font-outfit-medium text-base text-sky-300">Konumu Kullan</Text>
        </Pressable>
        {locationError && (
          <Text className="mx-5 mt-2 font-outfit text-sm text-red-300">{locationError}</Text>
        )}

        {/* İl Listesi */}
        <FlatList
          data={filtred}
          keyExtractor={(city) => city.name}
          className="mt-4"
          renderItem={({ item }) => {
            const isSelected = item.name == current;
            return (
              <Pressable
                className="mx-5 flex-row items-center gap-4 border-b border-white/5 py-3.5 active:opacity-60"
                onPress={() => selectCity(item)}
              >
                {/* Plaka Kodu - 1 -> 01 */}
                <View
                  className={`h-9 w-11 items-center justify-center rounded-lg ${isSelected ? "bg-sky-400/20" : "bg-white/5"}`}
                >
                  <Text
                    className={`font-outfit-semibold text-sm ${isSelected ? "text-sky-300" : "text-white/50"}`}
                  >
                    {String(item.plate).padStart(2, "0")}
                  </Text>
                </View>
                <Text
                  className={`flex-1 text-lg ${isSelected ? "font-outfit-semibold text-sky-300" : "font-outfit text-white"}`}
                >
                  {item.name}
                </Text>
                {isSelected && <MaterialCommunityIcons name="check" size={20} color="#7DD3FC" />}
              </Pressable>
            );
          }}
          ListEmptyComponent={
            <Text className="mt-10 text-center font-outfit text-base text-white/50">{`"${query}" ile eşleşen il yok`}</Text>
          }
        />
      </SafeAreaView>
    </View>
  );
};

export default Cities;
