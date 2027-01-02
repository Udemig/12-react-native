import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { tl } from "./../lib/data";
import { Img } from "./styled";

const EventRow = ({ event, index }) => {
  return (
    <Animated.View entering={FadeInDown.delay(index * 60)}>
      <Pressable
        className="row active:opacity-80"
        onPress={() => router.push(`/event/${event.id}`)}
      >
        <Img source={event.image} className="row-image" contentFit="cover" transition={300} />

        <View className="ml-4 flex-1">
          <Text className="accent">
            {event.day} {event.month} · {event.time}
          </Text>
          <Text className="row-title" numberOfLines={1}>
            {event.title}
          </Text>
          <Text className="row-venue" numberOfLines={1}>
            {event.venue}
          </Text>
        </View>

        <View className="items-end pl-2">
          <Text className="caption">BAŞLAYAN</Text>
          <Text className="price">{tl(event.price.k2)}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
};

export default EventRow;
