import { Gradient } from "@/components/styled.js";
import { startBooking } from "@/redux/booking-slice.js";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Redirect, router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import SeatMap from "../../components/seat-map";
import { confirmPayment } from "../../lib/device";
import { MAX_SEATS, tl, ZONES } from "./../../lib/data";
import { selectTotal } from "./../../redux/booking-slice";
import { selectEvent } from "./../../redux/events-slice";
import { purchase } from "./../../redux/tickets-slice";

const SeatsPage = () => {
  const { id } = useLocalSearchParams();
  const event = useSelector(selectEvent(id));
  const seats = useSelector((store) => store.booking.seats);
  const total = useSelector(selectTotal);
  const { bottom } = useSafeAreaInsets();
  const dispatch = useDispatch();
  const isEmpty = seats.length === 0;
  // useRef: değeri anında değişir ve ekranı yeniden renderlamaz, useState burada geç kalırdı
  const paying = useRef(false); // ödeme sürecindeki ikinci dokunuşu engeller

  // ekran açılınca bu etkinlik için sepeti başlat
  useEffect(() => {
    dispatch(startBooking(id));
  }, [id]);

  // ödeme yap
  const pay = async () => {
    // devam edeb ödeme varsa fonksiyonu çalıştırma
    if (paying.current) return;

    // ödeme sürecini başlat
    paying.current = true;

    // Parmak izi / Face ID penceresi kapanana kadar bekler
    const ok = await confirmPayment(`${tl(total)} ödemeyi onayla`);

    // kimlik doğrulanamzsa fonksiyonu durdur
    if (!ok) {
      paying.current = false; // vazgeçsrse yeniden deneyebilsin
      return;
    }

    // satın alma aksiyonunu hazırla
    const action = purchase({ eventId: id, seats, total });

    // aksiyonu reducer'a gönder
    dispatch(action);

    // başarılı titreşim ver
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // bilet sayfasına gönder
    // replace: bilet ekranı bu ekranın yerine geçsin, geri tuşu buraya döndürmesin
    router.replace(`/ticket/${action.payload.code}?fresh=1`);
  };

  if (!event) return <Redirect href="/" />;

  return (
    <SafeAreaView className="screen" edges={["top"]}>
      {/* Üst Kısım */}
      <View className="flex-row items-center px-5 pb-4">
        <Pressable className="btn-icon" onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color="white" />
        </Pressable>
        <View className="ml-4 flex-1">
          <Text className="heading" numberOfLines={1}>
            {event.title}
          </Text>
          <Text className="row-venue">
            {event.date} · {event.time}
          </Text>
        </View>
      </View>

      <ScrollView contentContainerClassName="pb-40" showsVerticalScrollIndicator={false}>
        {/* Sahne Işığı */}
        <View className="mb-6 mt-2">
          <View className="stage" />
          <Gradient colors={["rgba(212,255,63,0.2)", "transparent"]} className="stage-light" />
          <Text className="caption mt-3 text-center">SAHNE</Text>
        </View>

        {/* Koltuk Haritası */}
        <SeatMap sold={event.sold} />

        {/* Renk Açıklaması */}
        <View className="mt-6 flex-row flex-wrap justify-center px-5">
          {ZONES.map((zone) => (
            <View key={zone.key} className="legend mb-2">
              <View className={`legend-dot ${zone.dot}`} />
              <Text className="legend-text">
                {zone.label} {tl(event.price[zone.key])}
              </Text>
            </View>
          ))}
          <View className="legend mb-2">
            <View className={`legend-dot bg-white/10`} />
            <Text className="legend-text">Dolu</Text>
          </View>
        </View>
      </ScrollView>

      {/* Alt Panel: seçilen koltuklar ve ödeme */}
      <View className="sheet" style={{ paddingBottom: bottom + 16 }}>
        <View className="flex-row items-center justify-between">
          <Text className="caption">SEÇİLEN KOLTUKLAR</Text>
          <Text className="caption">
            {seats.length}/{MAX_SEATS}
          </Text>
        </View>

        <View className="mt-3 min-h-9 flex-row flex-wrap">
          {isEmpty && <Text className="body">Plandan koltuğuna dokun</Text>}
          {seats.map((seat) => (
            <Animated.View key={seat}>
              <View className="seat-chip">
                <Ionicons name="person" size={12} color="#D4FF3F" />
                <Text className="seat-chip-text ml-1.5">{seat}</Text>
              </View>
            </Animated.View>
          ))}
        </View>

        <Pressable
          className={`btn-primary mt-4 active:opacity-80 ${isEmpty ? "btn-disabled" : ""}`}
          disabled={isEmpty}
          onPress={pay}
        >
          <Ionicons name="finger-print" size={20} color={isEmpty ? "#fffff66" : "#09090b"} />
          <Text className={`btn-primary-text ${isEmpty ? "text-white/40" : ""}`}>
            {/* TODO: FİYAT DİNAMİK OLACAK */}
            {isEmpty ? "Koltuk Seç" : `${tl(total)} Öde`}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default SeatsPage;
