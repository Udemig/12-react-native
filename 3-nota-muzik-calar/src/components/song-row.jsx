import { View, Text, Pressable } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { router } from "expo-router";
import { Cover } from "./cover";
import LikeButton from "./like-button";
import { Ionicons } from "@expo/vector-icons";
import { usePlayer } from "../lib/player";
import { useFavorites } from "../lib/favorites";

const SongRow = ({ song, rank, index }) => {
  const { current, playing, toggle } = usePlayer();
  const { isFavorite, toggleFavorite } = useFavorites();
  const isCurrent = current?.trackId === song.trackId;
  const isPlaying = isCurrent && playing;

  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 50).springify()}>
      <Pressable
        className="row"
        onPress={() =>
          router.push({ pathname: "/song/[id]", params: { id: String(song.trackId) } })
        }
      >
        {rank !== undefined && <Text className="rank">{String(rank).padStart(2, "0")}</Text>}
        <Cover
          source={song.artworkUrl100.replace("100x100", "200x200")}
          className="row-cover"
          contentFit="cover"
          transition={300}
        />

        <View className="mx-3 flex-1">
          <Text className="card-title" numberOfLines={1}>
            {song.trackName}
          </Text>
          <Text className="card-artist" numberOfLines={1}>
            {song.trackName}
          </Text>
        </View>
        <LikeButton
          size={24}
          active={isFavorite(song.trackId)}
          onPress={() => toggleFavorite(song)}
        />
        <Pressable className="btn-round ml-3 active:scale-90" onPress={() => toggle(song)}>
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={20}
            color="white"
            style={{ marginLeft: 0 }}
          />
        </Pressable>
      </Pressable>
    </Animated.View>
  );
};

export default SongRow;
