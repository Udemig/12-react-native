import { Gradient, Img } from "@/components/styled.js";
import { Ionicons } from "@expo/vector-icons";
import { Redirect, useLocalSearchParams } from "expo-router";
import { router } from "expo-router/build/global-state/router.js";
import { Linking, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import { tl, ZONES } from "./../../lib/data";
import { selectEvent } from "./../../redux/events-slice";

const EventDetail = () => {
  // Adresteki [id] kısmını okur: /event/duman → "duman"
  const { id } = useLocalSearchParams();
  const event = useSelector(selectEvent(id));

  // Çentik ve alt çubuğun kapladığı boşluk
  const { top, bottom } = useSafeAreaInsets();

  // adres yanlışsa (örn: /event/yok) ana sayfaya dön
  if (!event) return <Redirect href="/" />;

  // google mapse yönlendir
  const openMap = () =>
    Linking.openURL(`https://maps.google.com/?q=${encodeURIComponent(event.venue + " İstanbul")}`);

  return (
    <View className="screen">
      <ScrollView contentContainerClassName="pb-36" showsVerticalScrollIndicator={false}>
        {/* Büyük görsel be üstündeki başlık */}
        <View>
          <Img source={event.image} className="hero" contentFit="cover" transition={300} />
          <Gradient
            colors={["transparent", "#09090B"]}
            className="absolute bottom-0 left-0 right-0 h-2/3"
          />
          <View className="absolute bottom-0 left-0 right-0 px-5">
            <Text className="accent">{event.category}</Text>
            <Text className="title mt-2">{event.title}</Text>
            <Text className="body mt-1 text-gl">{event.subtitle}</Text>
          </View>
        </View>

        {/* Tarih ve mekan */}
        <View className="info-card">
          <View className="info-row border-b border-white/5">
            <View className="info-icon">
              <Ionicons name="calendar" size={20} color="#D4FF3F" />
            </View>
            <View>
              <Text className="ticket-value mt-0">{event.date}</Text>
              <Text className="row-venue">Saat {event.time}</Text>
            </View>
          </View>
          <Pressable className="info-row border-b border-white/5" onPress={openMap}>
            <View className="info-icon">
              <Ionicons name="location" size={20} color="#D4FF3F" />
            </View>
            <View className="flex-1">
              <Text className="ticket-value mt-0">{event.date}</Text>
              <Text className="row-venue">{event.district}, İstanbul</Text>
            </View>
            <Ionicons name="navigate" size={18} color="rgba(255,255,255,0.4)" />
          </Pressable>
        </View>

        {/* Hakkında */}
        <Text className="section">Hakkında</Text>
        <Text className="body px-5">{event.about}</Text>

        {/* Fiyat */}
        <Text className="section">Fiyatlar</Text>
        <View className="px-5">
          {ZONES.map((zone) => (
            <View key={zone.key} className="zone-row">
              <View className={`legend-dot ${zone.dot}`} />
              <Text className="ml-2 flex-1 font-sg-medium text-base text-white">{zone.label}</Text>
              <Text className="price">{tl(event.price[zone.key])}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Geri Dön */}
      <Pressable
        className="btn-icon absolute left-5"
        style={{ top: top + 8 }}
        onPress={() => router.back()}
      >
        <Ionicons name="chevron-back" size={22} color="white" />
      </Pressable>

      {/* Alt Çubuk: Koltuk Seçimi */}
      <View className="bottom-bar" style={{ paddingBottom: bottom + 16 }}>
        <View>
          <Text className="caption">BAŞLAYAN FİYATLARLA</Text>
          <Text className="heading mt-1">{tl(event.price.k2)}</Text>
        </View>
        <Pressable
          className="btn btn-primary active:opacity:80"
          onPress={() => router.push(`/seats/${event.id}`)}
        >
          <Ionicons name="grid" size={18} color="#09090B" />
          <Text className="btn-primary-text">Koltuk Seç</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default EventDetail;
