import { router } from "expo-router";
import { useWindowDimensions } from "react-native";
import { Pressable, Text, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { Cover } from "./cover";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { usePlayer } from "../lib/player";

function FeaturedCard({ song, index }) {
  const { current, playing, toggle } = usePlayer();
  const isPlaying = current?.trackId === song.trackId && playing;

  return (
    <Pressable
      className="mx-12 flex-1 overflow-hidden rounded-[32px] border border-white/15 bg-panel"
      onPress={() => router.push({ pathname: "/song/[id]", params: { id: String(song.trackId) } })}
    >
      <Cover
        source={song.artworkUrl100.replace("100x100", "500x500")}
        className="flex-1"
        contentFit="cover"
      />
      <LinearGradient
        colors={["transparent", "rgba(14,8,24,0.95)"]}
        locations={[0.4, 1]}
        style={{ position: "absolute", inset: 0 }}
        pointerEvents="none"
      />
      <Text className="caption absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-white">
        #{index + 1} Popüler
      </Text>
      <View className="absolute bottom-0 left-0 right-0 flex-row items-end p-5">
        <View className="flex-1 pr-3">
          <Text className="font-outfit-bold text-2xl text-white" numberOfLines={2}>
            {song.trackName}
          </Text>
          <Text className="card-artist">{song.artisName}</Text>
        </View>
        <Pressable
          className="h-14 w-14 items-center justify-center rounded-full bg-white active:scale-90"
          onPress={() => toggle(song)}
        >
          <Ionicons name={isPlaying ? "pause" : "play"} size={26} color="#0E0818" />
        </Pressable>
      </View>
    </Pressable>
  );
}

export function FeaturedCarousel({ songs, onActive }) {
  const { width } = useWindowDimensions();
  const maxWidth = Math.min(width, 460);

  return (
    <Carousel
      loop={false}
      width={maxWidth}
      height={maxWidth * 0.95}
      data={songs}
      renderItem={({ item, index }) => <FeaturedCard song={item} index={index} />}
      mode="parallax"
      modeConfig={{
        parallaxScrollingScale: 0.88,
        parallaxScrollingOffset: 56,
      }}
      onSnapToItem={onActive}
    />
  );
}
