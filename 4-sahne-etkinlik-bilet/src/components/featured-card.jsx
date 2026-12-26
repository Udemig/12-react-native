import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { Gradient, Img } from "./styled";

const FeaturedCard = ({ event, width }) => {
  return (
    <Pressable
      className="featured active:opacity-90"
      style={{ width }}
      onPress={() => router.push(`/event/${event.id}`)}
    >
      <Img source={event.image} contentFit="cover" className="absolute inset-0" />
      <Gradient
        colors={["transparent", "rgba(9,9,11,0.95)"]}
        className="absolute bottom-0 left-0 right-0 h-3/4"
      />

      <View className="date-badge">
        <Text className="date-day">{event.day}</Text>
        <Text className="date-month">{event.month}</Text>
      </View>

      <View className="featured-body">
        <Text className="accent">{event.category}</Text>
        <Text className="featured-title" numberOfLines={2}>
          {event.title}
        </Text>
        <Text className="body mt-1">{event.venue}</Text>
      </View>
    </Pressable>
  );
};

export default FeaturedCard;
