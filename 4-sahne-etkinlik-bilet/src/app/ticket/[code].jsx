import { Gradient, Img } from "@/components/styled.js";
import { Ionicons } from "@expo/vector-icons";
import { Redirect, router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import QRCode from "react-native-qrcode-svg";
import Animated, { FadeInDown, ZoomIn } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import { tl } from "../../lib/data";
import { useMaxBrightness } from "../../lib/device";
import { selectEvent } from "./../../redux/events-slice";

const TicketDetail = () => {
  // code paramtresini al
  const { code, fresh } = useLocalSearchParams();

  // bilet'in ve event'in bilgerilerini al
  const ticket = useSelector((store) => store.tickets.list.find((t) => t.code === code));
  const event = useSelector(selectEvent(ticket?.eventId));

  // bilet açıkken ekran parlaklığını sonuna kadar açar
  useMaxBrightness();

  // bilet yoksa listeye dön
  if (!ticket) return <Redirect href="/tickets" />;

  // telefonun kendi paylaşma menüsünü açar
  const share = () => {};

  // bilet kartındaki bilgiler [başlıl,değer]
  const info = [
    ["TARİH", `${event.day} ${event.month}`],
    ["SAAT", event.time],
    ["KOLTUK", ticket.seats.join(", ")],
    ["TUTAR", tl(ticket.total)],
  ];

  return (
    <SafeAreaView className="screen">
      <View className="flex-row items-center justify-between px-5 pb-4">
        <Pressable className="btn-icon" onPress={() => router.dismissTo("/tickets")}>
          <Ionicons name="close" size={22} color="white" />
        </Pressable>

        <Text className="heading">Biletin</Text>

        <Pressable className="btn-icon" onPress={share}>
          <Ionicons name="share-outline" size={20} color="white" />
        </Pressable>
      </View>

      <ScrollView contentContainerClassName="pb-10" showsVerticalScrollIndicator={false}>
        {/* yalnız sayın aldıktan hemen sonra görünür */}
        {fresh && (
          <Animated.View entering={ZoomIn.springify()}>
            <View className="success">
              <Ionicons name="checkmark-circle" size={22} color="#D4FF3F" />
              <Text className="ml-3 font-sg-semibold text-[15px] text-volt">
                Ödeme tamam, biletin hazır!
              </Text>
            </View>
          </Animated.View>
        )}

        <Animated.View entering={FadeInDown.springify()}>
          <View className="ticket">
            {/* Görsel */}
            <View>
              <Img source={event.image} className="ticket-image" contentFit="cover" />
              <Gradient
                colors={["transparent", "#151518"]}
                className="absolute bottom-0 left-0 right-0 h-28"
              />
              <View className="absolute bottom-0 left-0 px-6">
                <Text className="accent">{event.category}</Text>
                <Text className="featured-title">{event.title}</Text>
              </View>
            </View>

            {/* Bilgiler */}
            <View className="ticket-grid">
              {info.map(([label, value]) => (
                <View key={label} className="ticket-cell">
                  <Text className="caption">{label}</Text>
                  <Text className="ticket-value">{value}</Text>
                </View>
              ))}
              <View className="ticket-cell">
                <Text className="caption">MEKAN</Text>
                <Text className="ticket-value">{event.venue}</Text>
              </View>
            </View>

            {/* Yırtma Çizgisi */}
            <View className="perforation">
              {/* Yuvarlaklar kenardan yarım taşar, bilet yırtığı gibi görünür */}
              <View className="notch -ml-4" />
              <View className="dashes" />
              <View className="notch -mr-4" />
            </View>

            {/* QR KOD*/}
            <View className="py-7">
              <View className="qr-box">
                {/* value: qr kod okutulunca çıkan yazı */}
                <QRCode value={code} size={170} color="#09090B" backgroundColor="#FFFFFF" />
                <Text className="code">{code}</Text>
              </View>
              <View className="mt-4 flex-row items-center justify-center">
                <Ionicons name="sunny" size={14} color="rgba(255,255,255,0.4)" />
                <Text className="legend-text ml-1.5">Okutma için ekran parlaklığı açıldı</Text>
              </View>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default TicketDetail;
