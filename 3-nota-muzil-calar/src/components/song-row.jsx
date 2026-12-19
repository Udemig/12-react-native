import { View, Text, Pressable } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { router } from "expo-router";
import { Cover } from "./cover";
import LikeButton from "./like-button";
import { Ionicons } from "@expo/vector-icons";

const SongRow = ({ song, rank, index }) => {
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
        <LikeButton size={24} active={false} onPress={() => {}} />
        <Pressable className="btn-round ml-3 active:scale-90">
          <Ionicons name="play" size={20} color="white" style={{ marginLeft: 0 }} />
        </Pressable>
      </Pressable>
    </Animated.View>
  );
};

export default SongRow;
