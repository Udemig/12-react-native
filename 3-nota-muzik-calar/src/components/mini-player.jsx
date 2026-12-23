import { View, Text, Pressable } from "react-native";
import Animated, { FadeInDown, FadeOutDown } from "react-native-reanimated";
import { BlurView } from "expo-blur";
import { Cover } from "./cover";
import { usePlayer } from "../lib/player";
import { router, usePathname } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const MiniPlayer = () => {
  const { current, playing, progress, toggle } = usePlayer();
  const pathname = usePathname();

  // aktif şarkı yoksa yada detay sayfasında gösterme
  if (!current || pathname.startsWith("/song")) return null;

  return (
    <Animated.View
      entering={FadeInDown.springify()}
      exiting={FadeOutDown}
      className="absolute bottom-6 left-4 right-4"
    >
      <Pressable
        className="mini-player active:scale-[0.98]"
        onPress={() =>
          router.push({ pathname: "/song/[id]", params: { id: String(current.trackId) } })
        }
      >
        {/* buzlu cam efekti */}
        <BlurView
          blurMethod="dimezisBlurView"
          intensity={1000}
          tint="dark"
          style={{ position: "absolute", inset: 0 }}
        />

        <Cover source={current.artworkUrl100} className="mini-cover" />

        <View className="mx-3 flex-1">
          <Text numberOfLines={1} className="card-title">
            {current.trackName}
          </Text>
          <Text numberOfLines={1} className="card-artist">
            {current.artistName}
          </Text>
        </View>

        <Pressable
          onPress={() => toggle(current)}
          className="btn-round ml-3 bg-white active:scale-90"
        >
          <Ionicons name={playing ? "pause" : "play"} size={20} />
        </Pressable>

        {/* İlerleme Çubuğu */}
        <View className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
          <View className="h-full bg-hot" style={{ width: `${progress * 100}%` }} />
        </View>
      </Pressable>
    </Animated.View>
  );
};

export default MiniPlayer;
