import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import Animated, { FadeInRight } from "react-native-reanimated";
import { useSelector } from "react-redux";
import { Img } from "../components/styled.js";
import { selectEvent } from "./../redux/events-slice";

const TicketStub = ({ ticket, index }) => {
  // bilette yalnızca eventId var, etkinliğin bilgilerini store'dan al
  const event = useSelector(selectEvent(ticket.eventId));

  console.log(event);

  return (
    <Animated.View entering={FadeInRight.delay(index * 100)}>
      <Pressable className="stub active:opacity-80">
        <Img source={event.image} className="stub-image" contentFit="cover" />

        <View className="flex-1 justify-center px-4">
          <Text className="accent">
            {event.day} {event.month} · {event.time}
          </Text>

          <Text className="row-title" numberOfLines={1}>
            {event.title}
          </Text>

          <Text className="row-venue" numberOfLines={1}>
            {event.venue}
          </Text>

          <Text className="mt-2 font-sg-semibold text-sm text-white/80">
            {ticket.seats.join(", ")}
          </Text>
        </View>

        <View className="stub-side">
          <View className="stub-notch -top-2" />
          <View className="stub-notch -bottom-2" />
          <Ionicons name="qr-code" size={28} color="#D4FF3F" />
          <Text className="caption mt-2">{ticket.seats.length} KİŞİ</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
};

export default TicketStub;
